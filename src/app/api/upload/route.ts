import { NextResponse } from "next/server";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export async function POST(request: Request) {
  const apiKey = process.env.IMG_API;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Image upload service is not configured." },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const image = formData.get("image");

    if (!(image instanceof File) || image.size === 0) {
      return NextResponse.json(
        { error: "Please select an image to upload." },
        { status: 400 }
      );
    }

    if (!ALLOWED_IMAGE_TYPES.includes(image.type)) {
      return NextResponse.json(
        { error: "Unsupported image format. Use JPG, PNG, WEBP or GIF." },
        { status: 400 }
      );
    }

    if (image.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image must be 5 MB or smaller." },
        { status: 400 }
      );
    }

    const base64Image = Buffer.from(await image.arrayBuffer()).toString(
      "base64"
    );

    const imgbbForm = new FormData();
    imgbbForm.append("key", apiKey);
    imgbbForm.append("image", base64Image);
    imgbbForm.append("name", image.name.replace(/\.[^/.]+$/, "") || "avatar");

    const response = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body: imgbbForm,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return NextResponse.json(
        { error: result?.error?.message || "Failed to upload image." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      url: result.data.url as string,
      displayUrl: result.data.display_url as string,
    });
  } catch (error) {
    console.error("Image upload failed:", error);
    return NextResponse.json(
      { error: "Failed to upload image. Please try again." },
      { status: 500 }
    );
  }
}
