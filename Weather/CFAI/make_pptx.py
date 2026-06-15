import os
import sys
import subprocess

# 1. Self-install python-pptx if missing
try:
    import pptx
except ImportError:
    print("python-pptx not found. Installing now...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "python-pptx"])
        import pptx
        print("python-pptx installed successfully!")
    except Exception as e:
        print(f"Error installing python-pptx: {e}")
        print("Please run 'pip install python-pptx' manually and rerun this script.")
        sys.exit(1)

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN

def create_presentation():
    prs = Presentation()
    
    # Define a clean color theme
    PURPLE = RGBColor(124, 58, 237)  # Primary Purple
    CYAN = RGBColor(6, 182, 212)     # Secondary Cyan
    DARK = RGBColor(15, 23, 42)      # Deep slate for text
    GRAY = RGBColor(100, 116, 139)   # Slate gray
    
    # Layout indices in standard python-pptx:
    # 0 = Title Slide
    # 1 = Title & Content
    # 5 = Title Only
    # 6 = Blank
    
    # ----------------------------------------------------
    # Slide 1: Title Slide
    # ----------------------------------------------------
    slide_layout = prs.slide_layouts[0]
    slide = prs.slides.add_slide(slide_layout)
    
    title = slide.shapes.title
    subtitle = slide.placeholders[1]
    
    title.text = "Algorithm Analyzer Pro"
    for paragraph in title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(40)
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
        
    subtitle.text = "An Interactive Sorting Visualizer, CPU Benchmarker, and Theoretical Complexity Dashboard\n\nComputer Science & Engineering Portfolio Project"
    for paragraph in subtitle.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(16)
        paragraph.font.color.rgb = DARK
        
    # ----------------------------------------------------
    # Slide 2: Objectives
    # ----------------------------------------------------
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = "Project Objectives"
    
    tf = slide.placeholders[1].text_frame
    tf.text = "Demystifying sorting complexity limits using a dual benchmarking methodology:"
    
    p = tf.add_paragraph()
    p.text = "• Real-Time Visual Animation: Spawns adjacent comparison loops (Bubble Sort) and tree-splitting recursion traces (Merge Sort) to construct visual cognitive models."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• True CPU Benchmarking: Measures actual execution times down to the microsecond using browser performance timers. Proves complexity boundaries on hardware."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Interactive Learning Sandbox: Provides custom sequence inputs, mathematical charts, and interview flashcards to serve as a comprehensive teaching tool."
    p.level = 0
    
    # Format text
    for paragraph in slide.shapes.title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
    for paragraph in tf.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(15)
        paragraph.font.color.rgb = DARK

    # ----------------------------------------------------
    # Slide 3: System Architecture
    # ----------------------------------------------------
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = "System Architecture"
    
    tf = slide.placeholders[1].text_frame
    tf.text = "Designed as a modern, decoupled Client-Side Single Page Application (SPA):"
    
    p = tf.add_paragraph()
    p.text = "• React.js 19 Framework: Component-based reactive interfaces with global context state providers."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• React Router (HashRouter): Client-side path routing that prevents 404 reload errors on static hosting."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Recharts SVG Graphing Engine: Lightweight vector charts plotting metrics dynamically."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• HTML5 Canvas & Flexbox: Renders arrays dynamically. Styles glassmorphic CSS variables for transitions."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• LocalStorage: Native storage caches user simulation history and settings persistent across runs."
    p.level = 0
    
    # Format text
    for paragraph in slide.shapes.title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
    for paragraph in tf.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(14)
        paragraph.font.color.rgb = DARK

    # ----------------------------------------------------
    # Slide 4: Algorithm Visualizer Page
    # ----------------------------------------------------
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = "Algorithm Visualizer Room"
    
    tf = slide.placeholders[1].text_frame
    tf.text = "Features dynamic inputs and side-by-side color-coded simulations:"
    
    p = tf.add_paragraph()
    p.text = "• User Controls: Random dataset shuffled distributions (random, reverse, sorted, nearly-sorted), N-size arrays sliders (10 to 100), and speed delays (5ms to 300ms)."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Manual Entry Sequence: Accepts comma-separated values (values 5 to 500) for custom test vectors."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Visual Tracers Legend:"
    p.level = 0
    p = tf.add_paragraph()
    p.text = "  - Crimson Red: Elements currently being compared."
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - Golden Amber: Elements undergoing swaps (Bubble) or writes (Merge)."
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - Emerald Green: Items in their finalized, sorted positions."
    p.level = 1
    p = tf.add_paragraph()
    p.text = "• Playback Utilities: Full start, pause, resume, and force-stop reset functions."
    p.level = 0
    
    # Format text
    for paragraph in slide.shapes.title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
    for paragraph in tf.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(13)
        paragraph.font.color.rgb = DARK

    # ----------------------------------------------------
    # Slide 5: Performance Dashboard
    # ----------------------------------------------------
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = "Performance Dashboard"
    
    tf = slide.placeholders[1].text_frame
    tf.text = "Dynamic benchmarking results logged to Recharts widgets:"
    
    p = tf.add_paragraph()
    p.text = "• Performance metrics: Tracks CPU execution time (ms), Comparisons, Swaps/Writes, and Efficiency."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Line Chart: Graphing local CPU execution times vs array sizes to plot scaling curves."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Bar Chart: Side-by-side comparison of operations overheads (Bubble comparisons vs Merge writes)."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Pie Chart: Breakdown showing the percentage share of CPU processing time occupied."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Leaderboard & History: Logs last 50 session runs; computes fastest runs and averages."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Data Exporting: One-click CSV spreadsheets download. Printable PDF dashboard templates."
    p.level = 0
    
    # Format text
    for paragraph in slide.shapes.title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
    for paragraph in tf.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(13)
        paragraph.font.color.rgb = DARK

    # ----------------------------------------------------
    # Slide 6: Complexity Analysis
    # ----------------------------------------------------
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = "Mathematical Complexity Theory"
    
    tf = slide.placeholders[1].text_frame
    tf.text = "Deconstructs mathematical limits of algorithmic execution:"
    
    p = tf.add_paragraph()
    p.text = "• Bubble Sort: Comparisons are C(N) = N * (N-1) / 2. Runtime scales as O(N²). Space overhead is O(1) in-place. Stable."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Merge Sort: Recurrence is T(N) = 2T(N/2) + O(N). Runtime consistently solves to O(N log N) via Master Theorem. Space overhead is O(N) auxiliary. Stable."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Theoretical Graphing: An interactive curves graph plots math lines of O(1), O(log N), O(N), O(N log N), and O(N²) to illustrate logarithmic flatlines compared to exponential curves."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Scaling Contrast: At size N=1,000, Bubble Sort performs 500,000 operations, while Merge Sort requires only ~10,000, illustrating the impact of complexity choices."
    p.level = 0
    
    # Format text
    for paragraph in slide.shapes.title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
    for paragraph in tf.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(13)
        paragraph.font.color.rgb = DARK

    # ----------------------------------------------------
    # Slide 7: Learning Center
    # ----------------------------------------------------
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = "Educational Module & Outcomes"
    
    tf = slide.placeholders[1].text_frame
    tf.text = "Structured as a comprehensive university study center:"
    
    p = tf.add_paragraph()
    p.text = "• Concept breakdowns: Collapsible accordions outlining advantages, disadvantages, and real-world database/OS applications."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Interactive Interview Prep: Flashcards that rotate 180 degrees using CSS 3D perspectives."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Flashcards content examples:"
    p.level = 0
    p = tf.add_paragraph()
    p.text = "  - Linked List Sort: Why Merge Sort is preferred (sequential access, pointers mapping O(1) space)."
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - Stability: Explanation of identical elements sequence preservation (Bubble is stable; Quick is not)."
    p.level = 1
    p = tf.add_paragraph()
    p.text = "  - O(N) Bubble optimized: early termination break checks."
    p.level = 1
    
    # Format text
    for paragraph in slide.shapes.title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
    for paragraph in tf.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(13)
        paragraph.font.color.rgb = DARK

    # ----------------------------------------------------
    # Slide 8: Summary & Project Status
    # ----------------------------------------------------
    slide = prs.slides.add_slide(prs.slide_layouts[1])
    slide.shapes.title.text = "Project Outcomes Summary"
    
    tf = slide.placeholders[1].text_frame
    tf.text = "Algorithm Analyzer Pro project is fully constructed and optimized:"
    
    p = tf.add_paragraph()
    p.text = "• Production Build Complete: Compiles cleanly into static assets in 1.04s. Zero errors."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Dynamic & Responsive: Runs locally at http://localhost:5173/. Mobile fluid columns, responsive controls layouts."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Interactive UI/UX: Fully functional dark mode persistence, animated overlays, and styled charts."
    p.level = 0
    p = tf.add_paragraph()
    p.text = "• Academic Ready: Prepared for grading and lab submissions. Includes detailed reports walkthrough and mathematical proofs slides."
    p.level = 0
    
    # Format text
    for paragraph in slide.shapes.title.text_frame.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.bold = True
        paragraph.font.color.rgb = PURPLE
    for paragraph in tf.paragraphs:
        paragraph.font.name = 'Arial'
        paragraph.font.size = Pt(14)
        paragraph.font.color.rgb = DARK

    # Save presentation
    filename = "Algorithm_Analyzer_Pro_Presentation.pptx"
    prs.save(filename)
    print(f"Presentation saved successfully as '{filename}'!")

if __name__ == "__main__":
    create_presentation()
