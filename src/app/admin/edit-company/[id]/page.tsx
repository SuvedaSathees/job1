"use client";

import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { DashboardShell } from "@/components/site/DashboardShell";
import { adminNav } from "@/lib/dashboard-nav";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { checkSEO, type SEOCheckResult } from "@/lib/seo-checker";
import { SEOScoreCard } from "@/components/site/SEOScoreCard";
import { Building2, Upload, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";

interface CompanyRow {
  id: string;
  name: string;
  logo_url: string | null;
  description: string | null;
  industry: string | null;
  location: string | null;
  website_url: string | null;
  featured: boolean;
  slug: string;
  seo_title: string | null;
  seo_description: string | null;
  focus_keyword: string | null;
  canonical_url: string | null;
  og_image: string | null;
}

// Helper to parse description HTML into separate fields
const parseDescriptionHtml = (htmlStr: string, companyName: string) => {
  const result = {
    description: "",
    whyWork: "",
    aboutCareers: "",
    careerOpportunities: "",
    exploreMoreOpportunities: "",
  };

  if (!htmlStr) return result;

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlStr, "text/html");
    const headings = doc.querySelectorAll("h2");

    // Helper to get text content from elements until next h2
    const getContentText = (startNode: Element) => {
      let content = "";
      let next = startNode.nextElementSibling;
      while (next && next.tagName !== "H2") {
        content += next.outerHTML + "\n";
        next = next.nextElementSibling;
      }

      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = content.trim();

      let text = "";
      tempDiv.childNodes.forEach((node) => {
        if (node.nodeName === "P") {
          text += node.textContent + "\n\n";
        } else if (node.nodeName === "UL") {
          node.childNodes.forEach((li) => {
            if (li.textContent?.trim()) {
              text += "• " + li.textContent.trim() + "\n";
            }
          });
          text += "\n";
        } else {
          text += node.textContent + "\n";
        }
      });
      return text.replace(/\n{3,}/g, "\n\n").trim();
    };

    if (headings.length === 0) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = htmlStr;
      result.description = tempDiv.textContent || "";
      return result;
    }

    headings.forEach((heading) => {
      const headingText = heading.textContent?.toLowerCase() || "";
      const content = getContentText(heading);

      if (headingText.includes("why work at")) {
        result.whyWork = content;
      } else if (
        headingText.includes("about careers") ||
        headingText.includes("benefits and work culture")
      ) {
        result.aboutCareers = content;
      } else if (headingText.includes("career opportunities")) {
        result.careerOpportunities = content;
      } else if (headingText.includes("explore more")) {
        result.exploreMoreOpportunities = content;
      } else if (headingText.includes("about")) {
        result.description = content;
      } else {
        // Fallback: append to description
        if (result.description) {
          result.description += "\n\n" + heading.outerHTML + "\n" + content;
        } else {
          result.description = content;
        }
      }
    });
  } catch (e) {
    console.error("Failed to parse description html", e);
    result.description = htmlStr;
  }

  return result;
};

// Helper to compile separate fields into HTML description
const compileDescription = (
  mainDesc: string,
  whyWork: string,
  aboutCareers: string,
  careerOpp: string,
  exploreMore: string,
  companyName: string
) => {
  let html = "";

  const formatParagraphs = (text: string) => {
    if (!text) return "";
    return text
      .split("\n\n")
      .map((p) => {
        const trimmed = p.trim();
        if (!trimmed) return "";
        // If it looks like bullet points, convert to ul/li
        if (trimmed.startsWith("•") || trimmed.startsWith("-") || trimmed.startsWith("*")) {
          const items = trimmed
            .split("\n")
            .map((item) => {
              const cleaned = item.replace(/^[•\-*]\s*/, "").trim();
              return cleaned ? `<li>${cleaned}</li>` : "";
            })
            .filter(Boolean)
            .join("\n");
          return `<ul>\n${items}\n</ul>`;
        }
        return `<p>\n${trimmed.replace(/\n/g, "<br />\n")}\n</p>`;
      })
      .filter(Boolean)
      .join("\n\n");
  };

  if (mainDesc) {
    html += `<h2>About ${companyName}</h2>\n${formatParagraphs(mainDesc)}\n\n`;
  }
  if (whyWork) {
    html += `<h2>Why Work at ${companyName}?</h2>\n${formatParagraphs(whyWork)}\n\n`;
  }
  if (aboutCareers) {
    html += `<h2>Benefits and Work Culture</h2>\n${formatParagraphs(aboutCareers)}\n\n`;
  }
  if (careerOpp) {
    html += `<h2>Career Opportunities</h2>\n${formatParagraphs(careerOpp)}\n\n`;
  }
  if (exploreMore) {
    html += `<h2>Explore More Opportunities</h2>\n${formatParagraphs(exploreMore)}\n\n`;
  }
  return html.trim();
};

export default function EditCompany() {
  const router = useRouter();
  const { id } = useParams() as { id: string };
  const [updating, setUpdating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [seoOpen, setSeoOpen] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [whyWork, setWhyWork] = useState("");
  const [aboutCareers, setAboutCareers] = useState("");
  const [careerOpportunities, setCareerOpportunities] = useState("");
  const [exploreMoreOpportunities, setExploreMoreOpportunities] = useState("");

  const [industry, setIndustry] = useState("Software & Tech");
  const [location, setLocation] = useState("Bengaluru");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [featured, setFeatured] = useState(false);

  // SEO states
  const [focusKeyword, setFocusKeyword] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");
  const [ogImage, setOgImage] = useState("");

  const [seoResult, setSeoResult] = useState<SEOCheckResult>({
    score: 0,
    label: "Needs Improvement",
    color: "red",
    checks: {
      keywordInTitle: false,
      keywordInDescription: false,
      keywordInSlug: false,
      contentLength: 0,
      contentLengthPass: false,
      hasAltText: false,
      hasInternalLinks: false,
      hasHeadings: false,
    },
  });

  const { data: company, isLoading } = useQuery({
    queryKey: ["admin-company-edit", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("companies")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as CompanyRow;
    },
  });

  // Load values when company data is fetched
  useEffect(() => {
    if (company) {
      setName(company.name || "");

      // Parse description HTML into separate fields
      const parsed = parseDescriptionHtml(company.description || "", company.name || "");
      setDescription(parsed.description);
      setWhyWork(parsed.whyWork);
      setAboutCareers(parsed.aboutCareers);
      setCareerOpportunities(parsed.careerOpportunities);
      setExploreMoreOpportunities(parsed.exploreMoreOpportunities);

      setIndustry(company.industry || "Software & Tech");
      setLocation(company.location || "Bengaluru");
      setWebsiteUrl(company.website_url || "");
      setLogoUrl(company.logo_url || "");
      setFeatured(company.featured || false);
      setFocusKeyword(company.focus_keyword || "");
      setSeoTitle(company.seo_title || "");
      setSeoDescription(company.seo_description || "");
      setSlug(company.slug || "");
      setCanonicalUrl(company.canonical_url || "");
      setOgImage(company.og_image || "");
    }
  }, [company]);

  // Live SEO checker trigger
  useEffect(() => {
    const compiledDescription = compileDescription(
      description,
      whyWork,
      aboutCareers,
      careerOpportunities,
      exploreMoreOpportunities,
      name
    );
    const res = checkSEO({
      title: seoTitle || name,
      description: compiledDescription,
      slug: slug,
      focusKeyword: focusKeyword,
      metaDescription: seoDescription,
      hasAltText: !!logoUrl,
    });
    setSeoResult(res);
  }, [name, description, whyWork, aboutCareers, careerOpportunities, exploreMoreOpportunities, slug, focusKeyword, seoTitle, seoDescription, logoUrl]);

  // Logo file upload handler
  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);

      // Verify active session before upload
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        toast.error("Session expired or inactive. Please log in again.");
        console.error("Upload failed: No active Supabase session.");
        return;
      }

      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("logos")
        .upload(filePath, file);

      if (uploadError) {
        console.error("Full storage upload error:", uploadError);
        throw new Error(`${uploadError.message} (Bucket: logos)`);
      }

      const { data } = supabase.storage.from("logos").getPublicUrl(filePath);
      setLogoUrl(data.publicUrl);
      toast.success("Logo uploaded successfully!");
    } catch (err: any) {
      toast.error("Logo upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) {
      toast.error("Name and Slug are required.");
      return;
    }

    setUpdating(true);

    // Verify active session before update
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("Session expired or inactive. Cannot save changes.");
      console.error("Update failed: No active Supabase session.");
      setUpdating(false);
      return;
    }

    // Auto-resolve duplicate slug conflicts by appending a suffix
    let finalSlug = slug;
    let isUnique = false;
    let suffix = 1;
    while (!isUnique) {
      const { data, error: queryError } = await supabase
        .from("companies")
        .select("id")
        .eq("slug", finalSlug)
        .neq("id", id) // Exclude current company
        .maybeSingle();
      if (queryError) break;
      if (!data) {
        isUnique = true;
      } else {
        finalSlug = `${slug}-${suffix}`;
        suffix++;
      }
    }

    const compiledDescription = compileDescription(
      description,
      whyWork,
      aboutCareers,
      careerOpportunities,
      exploreMoreOpportunities,
      name
    );

    const payload = {
      name,
      description: compiledDescription || null,
      industry: industry || null,
      location: location || null,
      website_url: websiteUrl || null,
      logo_url: logoUrl || null,
      featured,
      slug: finalSlug,
      seo_title: seoTitle || null,
      seo_description: seoDescription || null,
      focus_keyword: focusKeyword || null,
      canonical_url: canonicalUrl || null,
      og_image: ogImage || null,
    };

    const { error } = await supabase
      .from("companies")
      .update(payload)
      .eq("id", id);

    setUpdating(false);
    if (error) {
      console.error("Full company update database error:", error, "Payload:", payload);
      toast.error(`Failed to update company: ${error.message} (Detail: ${error.details || 'Row-level security policy violation on table companies'})`);
      return;
    }

    toast.success("Company updated successfully!");
    router.push("/admin/manage-companies");
  };

  if (isLoading) {
    return (
      <DashboardShell title="Edit Company" nav={adminNav} requireRole="admin">
        <div className="flex justify-center p-12 text-muted-foreground">
          <span className="flex h-5 w-5 rounded-full border-2 border-primary border-t-transparent animate-spin mr-3" />
          Loading company details...
        </div>
      </DashboardShell>
    );
  }

  if (!company) {
    return (
      <DashboardShell title="Edit Company" nav={adminNav} requireRole="admin">
        <div className="text-center p-12 text-muted-foreground">
          Company details not found.
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell title="Edit Company" nav={adminNav} requireRole="admin">
      <div className="mx-auto max-w-4xl space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
          {/* Main Info */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-foreground">Company Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sprinklr"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-foreground">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Software & SaaS"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-foreground">Headquarters Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Gurgaon, Haryana"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold text-foreground">Website URL</label>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* Company Overview */}
          <div>
            <label className="mb-1 block text-sm font-semibold text-foreground">Company Overview</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a brief overview of the company, history, and core values..."
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Why Work at Our Company? */}
          <div>
            <label className="mb-1 block text-sm font-semibold text-foreground">Why Work at Our Company?</label>
            <textarea
              rows={4}
              value={whyWork}
              onChange={(e) => setWhyWork(e.target.value)}
              placeholder="What reasons make candidates join the company? Key highlights, mission, or growth scope..."
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Benefits and Work Culture */}
          <div>
            <label className="mb-1 block text-sm font-semibold text-foreground">Benefits and Work Culture</label>
            <textarea
              rows={4}
              value={aboutCareers}
              onChange={(e) => setAboutCareers(e.target.value)}
              placeholder="What makes the company a great workplace? Benefits, work culture, work-life balance..."
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Career Opportunities */}
          <div>
            <label className="mb-1 block text-sm font-semibold text-foreground">Career Opportunities</label>
            <textarea
              rows={4}
              value={careerOpportunities}
              onChange={(e) => setCareerOpportunities(e.target.value)}
              placeholder="What roles or paths are typically available? List key job functions (use bullet points starting with •, - or *)..."
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Explore More Opportunities */}
          <div>
            <label className="mb-1 block text-sm font-semibold text-foreground">Explore More Opportunities</label>
            <textarea
              rows={4}
              value={exploreMoreOpportunities}
              onChange={(e) => setExploreMoreOpportunities(e.target.value)}
              placeholder="Include links or instructions on how candidates can explore other listings, internships, or off-campus drives..."
              className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Logo Upload & Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-dashed border-border p-4 bg-secondary/15">
            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-background p-1.5 shadow-inner overflow-hidden">
                {logoUrl ? (
                  <Image src={logoUrl} alt="Company logo preview" fill className="object-contain p-1" />
                ) : (
                  <Building2 className="h-8 w-8 text-muted-foreground" />
                )}
              </div>
              <div>
                <div className="text-sm font-semibold">Company Logo</div>
                <div className="text-xs text-muted-foreground mt-0.5">Upload a clean PNG/JPG logo. Max size 2MB.</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="relative flex items-center justify-center h-9 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-bold shadow-sm transition cursor-pointer select-none">
                <Upload className="h-3.5 w-3.5 mr-1.5" />
                {uploading ? "Uploading..." : "Upload Logo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Featured Toggle */}
          <div className="flex items-center justify-between p-1">
            <div>
              <div className="text-sm font-semibold">Featured Company</div>
              <div className="text-xs text-muted-foreground mt-0.5">Showcase this company prominently on the portal.</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="sr-only peer cursor-pointer"
              />
              <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>

          {/* SEO score card is placed before advanced settings */}
          <SEOScoreCard seoResult={seoResult} />

          {/* SEO Control Panel Accordion */}
          <div className="rounded-xl border border-border overflow-hidden">
            <button
              type="button"
              onClick={() => setSeoOpen(!seoOpen)}
              className="flex w-full items-center justify-between bg-secondary/15 px-4 py-3 text-left font-bold text-foreground text-sm cursor-pointer hover:bg-secondary/35 transition"
            >
              <span className="flex items-center gap-1.5">SEO Control Panel Settings</span>
              {seoOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {seoOpen && (
              <div className="p-4 space-y-4 border-t border-border bg-card">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-foreground/80">Focus Keyword</label>
                    <input
                      type="text"
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      placeholder="e.g. Sprinklr Careers"
                      className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-foreground/80">URL Slug</label>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="e.g. sprinklr"
                      className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-foreground/80">SEO Meta Title</label>
                    <input
                      type="text"
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      placeholder="Title displayed in Google searches"
                      className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-foreground/80">Canonical URL</label>
                    <input
                      type="url"
                      value={canonicalUrl}
                      onChange={(e) => setCanonicalUrl(e.target.value)}
                      placeholder="https://myjobcampus.com/companies/..."
                      className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-foreground/80">Meta Description</label>
                  <textarea
                    rows={3}
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    placeholder="Short description displayed under SEO Title in Google search results (max 160 characters)..."
                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-foreground/80">Open Graph Image (Social Share Image)</label>
                  <input
                    type="text"
                    value={ogImage}
                    onChange={(e) => setOgImage(e.target.value)}
                    placeholder="Image URL for social previews"
                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-3 border-t border-border">
            <Button type="submit" disabled={updating} className="rounded-full cursor-pointer">
              {updating ? "Saving..." : "Save Changes"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/admin/manage-companies")}
              className="rounded-full cursor-pointer"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}
