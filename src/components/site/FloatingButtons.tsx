import { Instagram } from "lucide-react";

export function FloatingButtons() {
  return (
    <>
      <a
        href="https://www.instagram.com/myjobcampustamil?igsh=Zzdlc3RrNTZpYWtt "
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Instagram"
        className="fixed bottom-5 left-5 z-30 grid h-12 w-12 place-items-center rounded-full text-white shadow-lg transition-transform hover:scale-110"
        style={{ background: "linear-gradient(135deg, #f58529, #dd2a7b, #8134af)" }}
      >
        <Instagram className="h-5 w-5" />
      </a>
      <a
        href="https://wa.me/918610324067?text=Hi%20My%20Job%20Campus%2C%20please%20send%20me%20instant%20job%20alerts"
        target="_blank"
        rel="noreferrer noopener"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="h-5 w-5">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.665.988 3.411 1.509 5.352 1.51 5.485.002 9.948-4.468 9.95-9.953.002-2.657-1.02-5.155-2.88-7.019-1.86-1.866-4.346-2.891-7.014-2.892-5.486 0-9.95 4.46-9.954 9.948-.002 1.832.482 3.621 1.398 5.201l-.994 3.63 3.72-.976zm11.37-6.953c-.301-.15-1.782-.88-2.057-.98-.275-.101-.476-.15-.676.15-.2.3-.778.98-.953 1.18-.175.201-.35.226-.651.076-1.07-.538-1.879-1.002-2.634-2.298-.2-.343.2-.318.571-1.057.06-.126.03-.238-.015-.339-.046-.101-.476-1.144-.652-1.569-.171-.414-.343-.357-.476-.364-.121-.006-.26-.008-.4-.008s-.37.051-.564.26c-.195.21-.744.727-.744 1.772s.761 2.055.866 2.2c.105.14 1.493 2.28 3.618 3.199.506.219.9.35 1.209.449.508.162.971.139 1.337.085.408-.06 1.782-.728 2.032-1.432.25-.704.25-1.306.175-1.432-.075-.126-.275-.201-.576-.351z"/>
        </svg>
        Get Instant Job Alerts
      </a>
    </>
  );
}
