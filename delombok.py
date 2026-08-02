import os
import re

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    if 'lombok' not in content and '@Getter' not in content and '@Data' not in content:
        return

    # Remove lombok imports
    content = re.sub(r'import lombok\..*?;\n', '', content)
    
    # Remove annotations
    annotations_to_remove = ['@Getter', '@Setter', '@NoArgsConstructor', '@AllArgsConstructor', '@Builder', '@Data']
    for ann in annotations_to_remove:
        content = content.replace(ann + '\n', '')
        content = content.replace(ann + '\r\n', '')
        content = content.replace(ann, '')

    # Extract class name
    class_match = re.search(r'public class (\w+)(?:<.*?>)?', content)
    if not class_match:
        return
    class_name = class_match.group(1)

    # Extract fields
    fields = []
    # match private/protected fields
    field_matches = re.finditer(r'(?:private|protected)\s+(?!static\s+)(\w+(?:<.*?>)?)\s+(\w+)(?:\s*=\s*[^;]+)?;', content)
    for m in field_matches:
        fields.append((m.group(1), m.group(2)))

    methods = []
    
    # NoArgsConstructor
    methods.append(f"    public {class_name}() {{}}\n")
    
    # AllArgsConstructor
    if fields:
        args = ', '.join([f"{t} {n}" for t, n in fields])
        assignments = '\n'.join([f"        this.{n} = {n};" for t, n in fields])
        methods.append(f"    public {class_name}({args}) {{\n{assignments}\n    }}\n")
        
    # Getters and Setters
    for t, n in fields:
        cap_name = n[0].upper() + n[1:]
        
        # builder for ApiResponse? handled manually if needed.
        
        # getter
        methods.append(f"    public {t} get{cap_name}() {{\n        return {n};\n    }}\n")
        # setter
        methods.append(f"    public void set{cap_name}({t} {n}) {{\n        this.{n} = {n};\n    }}\n")

    methods_str = "\n".join(methods)
    
    # Insert methods before the last closing brace
    last_brace_idx = content.rfind('}')
    if last_brace_idx != -1:
        content = content[:last_brace_idx] + "\n" + methods_str + content[last_brace_idx:]

    with open(filepath, 'w') as f:
        f.write(content)

def main():
    root_dir = 'backend/src/main/java'
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            if file.endswith('.java'):
                process_file(os.path.join(subdir, file))

if __name__ == '__main__':
    main()
