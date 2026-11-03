import docx

doc = docx.Document(r"D:\Download\Revisi Cue Card.docx")

print("=== SECTIONS ===")
for s in doc.sections:
    print(f"Page: {s.page_width.pt} x {s.page_height.pt} pt, Margins: T={s.top_margin.pt}, B={s.bottom_margin.pt}, L={s.left_margin.pt}, R={s.right_margin.pt}")

print("\n=== BODY ELEMENTS ===")
for idx, child in enumerate(doc._body._element):
    tag = child.tag.split("}")[-1]
    if tag == "p":
        p = docx.text.paragraph.Paragraph(child, doc)
        pb = "w:br" in child.xml and 'type="page"' in child.xml
        pbb = "<w:pageBreakBefore" in child.xml
        runs = [(r.text, r.bold, r.font.name, r.font.size.pt if r.font.size else None, str(r.font.color.rgb) if r.font.color else None) for r in p.runs]
        print(f"[{idx}] P (style={p.style.name}, PB={pb}, PBB={pbb}): {p.text[:60]} | Runs={runs[:2]}")
    elif tag == "tbl":
        t = docx.table.Table(child, doc)
        print(f"[{idx}] TBL (rows={len(t.rows)}, cols={len(t.columns)}, style={t.style.name}):")
        for r_idx, r in enumerate(t.rows):
            for c_idx, c in enumerate(r.cells):
                txt = c.text.strip().replace("\n", " ")
                print(f"     R{r_idx}C{c_idx}: {txt[:70]}")
