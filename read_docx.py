import docx
import os

def read_docx(file_path):
    """读取Word文档内容"""
    try:
        doc = docx.Document(file_path)
        content = []
        
        # 读取标题
        content.append(f"=== {os.path.basename(file_path)} ===\n")
        
        # 读取文档内容
        for para in doc.paragraphs:
            if para.text.strip():
                content.append(para.text)
                
        # 读取表格内容
        for table in doc.tables:
            content.append("\n=== 表格内容 ===")
            for row in table.rows:
                row_text = [cell.text.strip() for cell in row.cells]
                content.append(" | ".join(row_text))
        
        return "\n".join(content)
    except Exception as e:
        return f"读取文档时出错: {e}"

# 读取两个文档
if __name__ == "__main__":
    files = ["软件需求规格说明书.docx", "软件设计说明书.docx"]
    
    for file in files:
        file_path = os.path.join(os.getcwd(), file)
        if os.path.exists(file_path):
            print(read_docx(file_path))
            print("\n" + "="*50 + "\n")
        else:
            print(f"文件不存在: {file_path}")