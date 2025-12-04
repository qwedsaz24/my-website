import docx
import os

# 读取需求说明书
try:
    doc = docx.Document('需求说明书.docx')
    print("=== 需求说明书内容 ===")
    for i, para in enumerate(doc.paragraphs[:20]):  # 只读取前20个段落
        if para.text.strip():
            print(f"{i+1}. {para.text}")
    print("\n")
except Exception as e:
    print(f"读取需求说明书出错: {e}")

# 读取软件说明书
try:
    doc = docx.Document('软件说明书.docx')
    print("=== 软件说明书内容 ===")
    for i, para in enumerate(doc.paragraphs[:20]):  # 只读取前20个段落
        if para.text.strip():
            print(f"{i+1}. {para.text}")
except Exception as e:
    print(f"读取软件说明书出错: {e}")