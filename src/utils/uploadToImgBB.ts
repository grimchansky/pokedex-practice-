export async function uploadToImgBB(file: File): Promise<string | null> {
  const apiKey = "YOUR_IMGBB_API_KEY";
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (data.success) {
      return data.data.url;
    } else {
      console.error("Ошибка загрузки в ImgBB:", data);
      return null;
    }
  } catch (error) {
    console.error("Ошибка запроса к ImgBB:", error);
    return null;
  }
}
