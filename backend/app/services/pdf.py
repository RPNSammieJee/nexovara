import pymupdf


class PdfError(Exception):
    """A PDF problem that is safe to show to the user."""


def extract_pages(data: bytes, max_pages: int) -> list[str]:
    """Returns the text of each page, in order. Page 1 is index 0."""
    try:
        with pymupdf.open(stream=data, filetype="pdf") as doc:
            if doc.needs_pass:
                raise PdfError("Password-protected PDFs are not supported.")
            if doc.page_count > max_pages:
                raise PdfError(f"This PDF has more than {max_pages} pages.")
            return [page.get_text("text") for page in doc]
    except PdfError:
        raise
    except Exception as exc:  # corrupt or unusual files raise many different errors
        raise PdfError("This file could not be read as a PDF.") from exc