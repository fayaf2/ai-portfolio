import fitz  # PyMuPDF
import json
import os

pdf_path = "d:\\FAYAZ PM\\What_an_unbelievable_tribute_to_my_Career__1784094782.pdf"
cover_image_path = "d:\\FAYAZ PM\\public\\book-cover.png"

try:
    doc = fitz.open(pdf_path)
    
    # Extract cover image
    page = doc.load_page(0)  # first page
    pix = page.get_pixmap(dpi=150)
    pix.save(cover_image_path)
    
    # Extract text from first few pages for briefing
    text = ""
    for i in range(min(5, len(doc))):
        text += doc.load_page(i).get_text("text") + "\n\n"
        
    result = {
        "success": True,
        "cover_saved_to": cover_image_path,
        "text_preview": text[:1500]  # Just need a preview to build the briefing
    }
except Exception as e:
    result = {
        "success": False,
        "error": str(e)
    }

print(json.dumps(result, indent=2))
