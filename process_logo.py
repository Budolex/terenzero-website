from PIL import Image, ImageOps

def process_logo():
    # Load original logo (PNG)
    try:
        img = Image.open('static/img/logo.png').convert("RGBA")
    except FileNotFoundError:
        print("Error: static/img/logo.png not found.")
        return

    # 1. Create Transparent Logo (Remove White Background)
    # Strategy: Convert white pixels to transparent
    # Simple method: If pixel is close to white, make it transparent.
    datas = img.getdata()
    new_data = []
    for item in datas:
        # Check if white (taking some tolerance)
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
    
    img_transparent = Image.new("RGBA", img.size)
    img_transparent.putdata(new_data)
    img_transparent.save("static/img/logo-no-bg.png", "PNG")
    print("Saved static/img/logo-no-bg.png")

    # 2. Create Dark Mode Logo (Invert Dark Colors to White/Light)
    # We take the transparent image. If a pixel is NOT transparent and is dark, we make it light.
    # TerenZero Colors: Navy (#0f3d64), Orange (#ff8c00).
    # In Dark Mode: Orange is okay. Navy is invisible. We should change Navy to White or Light Blue.
    
    dark_mode_data = []
    trans_data = img_transparent.getdata()
    for item in trans_data:
        # item is (r, g, b, a)
        if item[3] == 0:
            dark_mode_data.append(item)
        else:
            # Check if it's the Navy color (dark blue)
            # R=15, G=61, B=100. Let's say if R<50 and B>50.
            if item[0] < 100 and item[1] < 100 and item[2] < 150:
                # Change to White or Light Blue (#9bcbf4 from our CSS)
                dark_mode_data.append((255, 255, 255, 255)) # White text for dark mode
            else:
                dark_mode_data.append(item) # Keep Orange as is
    
    img_dark = Image.new("RGBA", img.size)
    img_dark.putdata(dark_mode_data)
    img_dark.save("static/img/logo-dark.png", "PNG")
    print("Saved static/img/logo-dark.png")

    # 3. Create Favicon (Crop to Icon)
    # Assuming the logo has icon on top/left and text.
    # The generated logo seems to be square-ish but let's assume we want to crop the top 60% or center.
    # Actually, simplistic approach: Resize the transparent logo to 64x64.
    # Better: Crop to content first.
    bbox = img_transparent.getbbox()
    if bbox:
        img_cropped = img_transparent.crop(bbox)
        # If the text is at the bottom, we might want to crop it out for the "Icon".
        # Let's check aspect ratio. If height > width, maybe icon is top.
        # Let's just resize the whole thing for now as a safe bet, or try to be smart.
        # User said "making the logo different" - maybe just the icon.
        # Let's crop the top half roughly? No, that's risky without seeing it. 
        # Safest: Use the whole transparent logo as favicon but resized.
        # Even Better: The logo generation prompt said "Icon should represent...". 
        # I'll just resize the *cropped* transparent logo to standard favicon sizes.
        
        # Resize to square canvas
        # Create a square canvas of max(w, h)
        w, h = img_cropped.size
        size = max(w, h)
        img_square = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        # Paste centered
        img_square.paste(img_cropped, ((size - w) // 2, (size - h) // 2))
        
        favicon = img_square.resize((64, 64), Image.Resampling.LANCZOS)
        favicon.save("static/img/favicon.png", "PNG")
        favicon.save("static/img/favicon.ico", format='ICO')
        print("Saved static/img/favicon.png and .ico")
        
        # 4. Navbar Icon (Simplified)
        # If we really want to separate icon from text, we'd need to know where the text is.
        # Assuming typical vertical logo: Icon Top, Text Bottom.
        # Let's try to crop the top 60% of the bounding box.
        # This is a heuristic.
        icon_crop = img_cropped.crop((0, 0, w, int(h * 0.65)))
        icon_crop.save("static/img/logo-icon-only.png", "PNG")
        print("Saved static/img/logo-icon-only.png (Heuristic Top 65%)")

if __name__ == "__main__":
    process_logo()
