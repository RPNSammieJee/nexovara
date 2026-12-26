def chunk_text(text: str, size: int = 1000, overlap: int = 150) -> list[str]:
    """Splits text into pieces of at most `size` characters, cutting at spaces.

    Neighbouring chunks share about `overlap` characters, so a sentence that
    falls on a boundary still appears whole in at least one chunk.
    """
    if overlap >= size // 2:
        raise ValueError("overlap must be less than half of size")

    text = " ".join(text.replace("\x00", "").split())  # normalise whitespace
    if not text:
        return []

    chunks: list[str] = []
    start = 0
    while start < len(text):
        end = min(start + size, len(text))
        if end < len(text):
            cut = text.rfind(" ", start + size // 2, end)
            if cut != -1:
                end = cut
        chunks.append(text[start:end].strip())
        if end >= len(text):
            break
        # Step back by `overlap`, then snap forward to a word boundary.
        space = text.find(" ", end - overlap, end)
        start = space + 1 if space != -1 else end
    return [c for c in chunks if c]


def build_chunks(pages: list[str]) -> list[tuple[int, str]]:
    """Chunks each page separately, so every chunk has exactly one page number."""
    result: list[tuple[int, str]] = []
    for page_number, page_text in enumerate(pages, start=1):
        for piece in chunk_text(page_text):
            result.append((page_number, piece))
    return result