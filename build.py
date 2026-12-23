from pathlib import Path

root = Path(__file__).parent
src = root / "src"

def read(name):
    return (src / name).read_text(encoding="utf-8")

css = read("style.css")
body = read("body.html")
js = "\n".join(read(n) for n in ["engine.js", "figures.js", "scenes.js", "stick.js", "widgets.js", "quiz.js", "main.js"])

favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%8F%80%3C/text%3E%3C/svg%3E"

page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Magic Basketball Rules Guide</title>
<meta name="description" content="Learn the basketball rules, watch how they work, and test yourself with a quiz. Includes our league's special rules.">
<meta property="og:title" content="Magic Basketball Rules Guide">
<meta property="og:description" content="Learn the rules, watch how they work, then take the quiz!">
<meta name="theme-color" content="#0B1B33">
<link rel="icon" href="{favicon}">
<style>
{css}
</style>
</head>
<body>
{body}
<script>
{js}
</script>
</body>
</html>
"""

(root / "index.html").write_text(page, encoding="utf-8")
print("built index.html", len(page), "bytes")
