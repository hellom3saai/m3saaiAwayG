const portfolioItems = [
  { name: "Prop : ", image: "https://i.postimg.cc/qRPjPNq8/A5.png", categories: "Prop" },
  { name: "UI : Bank + System (UI ธนาคาร + เชื่อม)", image: "https://i.postimg.cc/nrPCPxMc/a.png", category: "UI" },
  { name: "Map : การาจกลาง 3", youtube: "https://youtu.be/3tyNtVkVUwc", categories: "Map" },
  { name: "UI : Inventory + System (UI กระเป๋า + เชื่อม)", image: "https://i.postimg.cc/JzfR0qsq/jtrs.png", category: "UI" },
  { name: "Map : จุดเกิดเด็กใหม่", image: "https://i.postimg.cc/wTv7CwKW/A15.png", categories: "Map" },
  { name: "UI : Economy + System (UI ขายของตลาดโลก + เชื่อม)", image: "https://i.postimg.cc/Dw970gSc/gwa.png", category: ["UI", "Script"] },
  { name: "Map : สภา 1", image: "https://i.postimg.cc/pTwqwmrS/A9.png", categories: "Map" },
  { name: "UI : Gachapon + System (UI กาชาปอง + เชื่อม)", image: "https://i.postimg.cc/XYRnq8rH/jtsrdt.png", category: "UI" },
  { name: "Script : ระบบ Airdrop", image: "https://i.postimg.cc/3RsnskND/A2.png", categories: "Script" },
  { name: "UI : Speedometer + System (UI ความเร็วรถ + เชื่อม)", image: "https://i.postimg.cc/QCyHyDVV/spedometer.png", category: "UI" },
  { name: "Map : จุดเล่น Airdrop ลอยฟ้า 1", youtube: "https://www.youtube.com/watch?v=iM4l0fOOAoY", categories: "Map" },
  { name: "Prop : ", image: "https://i.postimg.cc/Y95b5v0d/A8.png", categories: "Prop" },
  { name: "UI : Shop + System (UI ร้านค้า + เชื่อม)", image: "https://i.postimg.cc/yxbkbKW6/9dasda.png", category: "UI" },
  { name: "Map : การาจกลาง 1", youtube: "https://youtu.be/NyaumOwg7JY?si=Xwnx0tRxMPjU3Ynu", categories: "Map" },
  { name: "UI : Garage + System (UI การาจ + เชื่อม)", image: "https://i.postimg.cc/vZJGTz4V/dsadsadsadsaas.png", category: "UI" },
  { name: "Prop : ", image: "https://i.postimg.cc/G2WqW4tv/A6.png", categories: "Prop" },
  { name: "UI : Loading + System (UI กำลังโหลด + เชื่อม)", image: "https://i.postimg.cc/1XjfjS4m/dsadasddas.png", category: "UI" },
  { name: "Map : สวนสาธารณะ", image: "https://i.postimg.cc/sDXvkTFW/A11.png", categories: "Map" },
  { name: "UI : Card + System (UI Card + เชื่อม)", image: "https://i.postimg.cc/T3zT19K0/hreh.png", category: "UI" },
  { name: "Map : การาจกลาง 4", youtube: "https://youtu.be/L743cyFlwnQ", categories: "Map" },
  { name: "Script : เก็บของท้ายรถ Dialog", image: "https://i.postimg.cc/XJRQRrqB/A1.png", categories: "Script" },
  { name: "UI : Car Shop + System (UI ร้านรถ + เชื่อม)", image: "https://i.postimg.cc/C5QzQ0d5/dsadsadas.png", category: "UI" },
  { name: "Map : จุดเกิดเด็กใหม่", image: "https://i.postimg.cc/hvVpcKQb/A10.png", categories: "Map" },
  { name: "Prop : ", image: "https://i.postimg.cc/W3BXBdzm/A7.png", categories: "Prop" },
  { name: "UI : Register + System (UI ลงทะเบียน + เชื่อม)", image: "https://i.postimg.cc/t4K9J5s2/image.png", categories: ["UI", "Script"] },
  { name: "Map : เลเบล", youtube: "https://youtu.be/E2Xj1rPSI_8", categories: "Map" },
  { name: "UI : Crafting Table + System (UI โต๊ะคราฟ + เชื่อม)", image: "https://i.postimg.cc/3NcdchWx/dsadsada.png", category: "UI" },
  { name: "Map : จุดเกิดเด็กใหม่", image: "https://i.postimg.cc/3JRdstMd/A13.png", categories: "Map" },
  { name: "UI : Stats + System (UI สถานะผู้เล่น + เชื่อม)", image: "https://i.postimg.cc/qvPpqLNy/gdswa.png", category: ["UI", "Script"] },
  { name: "Prop : ", image: "https://i.postimg.cc/xCwtwX8c/A3.png", categories: "Prop" },
  { name: "UI : Economy + System (UI ขายของตลาดโลก + เชื่อม)", image: "https://i.postimg.cc/hv5f5nhK/1.png", category: "UI" },
  { name: "Map : สภา 2", image: "https://i.postimg.cc/3JRdstMk/A12.png", categories: "Map" },
  { name: "Map : ที่แต่งงาน", youtube: "https://youtu.be/YVfSFoKytkE", categories: "Map" },
  { name: "UI : Crafting Table + System (UI โต๊ะคราฟ + เชื่อม)", image: "https://i.postimg.cc/2SsCyw17/gresj.png", category: ["UI", "Script"] },
  { name: "Map : การาจกลาง 2", youtube: "https://youtu.be/ss6pBu5lbhw?si=SJpdCdeTj0j1yrMo", categories: "Map" },
  { name: "Prop : ", image: "https://i.postimg.cc/W3BXBdzd/A4.png", categories: "Prop" },
  { name: "Map : จุดเล่น Airdrop ลอยฟ้า 2", youtube: "https://youtu.be/CsxQgOv1-fA", categories: "Map" },
  { name: "UI : Skin Shop + System (UI ร้านขายชุด + เชื่อม)", image: "https://i.postimg.cc/nhynrkXs/dsadasdsadas.png", category: "UI" },
  { name: "UI : Airdrop + System (UI Airdrop + เชื่อม)", image: "https://i.postimg.cc/K86mjN1p/rgegrge.png", category: "UI" },
  { name: "Map : จุดเกิดเด็กใหม่", image: "https://i.postimg.cc/yYdkMLqJ/A14.png", categories: "Map" },

];

const filters = document.querySelectorAll(".filter");
const grid = document.querySelector("#portfolioGrid");

let activeFilter = "all";

function getCategories(item) {
  if (Array.isArray(item.categories)) return item.categories.slice(0, 3);
  if (typeof item.categories === "string") return [item.categories];
  if (Array.isArray(item.category)) return item.category.slice(0, 3);
  if (typeof item.category === "string") return [item.category];
  return [item.category];
}

function getYouTubeId(url) {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.split("/").filter(Boolean)[0] || "";
    }

    if (parsedUrl.hostname.includes("youtube.com")) {
      if (parsedUrl.pathname.includes("/shorts/")) {
        return parsedUrl.pathname.split("/shorts/")[1].split("/")[0];
      }

      if (parsedUrl.pathname.includes("/embed/")) {
        return parsedUrl.pathname.split("/embed/")[1].split("/")[0];
      }

      return parsedUrl.searchParams.get("v") || "";
    }
  } catch (error) {
    return "";
  }

  return "";
}

function getYouTubeWatchUrl(id, fallbackUrl) {
  return fallbackUrl || `https://www.youtube.com/watch?v=${id}`;
}

function getYouTubeThumbnailUrl(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

function renderPortfolio() {
  grid.innerHTML = "";

  portfolioItems.forEach((item) => {
    const categories = getCategories(item);
    const card = document.createElement("article");
    const mediaWrap = document.createElement("div");
    const body = document.createElement("div");
    const title = document.createElement("h2");
    const tags = document.createElement("div");
    const youtubeUrl = item.youtube || item.video;
    const youtubeId = getYouTubeId(youtubeUrl);

    card.className = "work-card"; 
    card.dataset.categories = categories.join(",");

    mediaWrap.className = "work-image";

    if (youtubeId) {
      const youtubeLink = document.createElement("a");
      const thumbnail = document.createElement("img");
      const playButton = document.createElement("span");

      youtubeLink.className = "youtube-cover";
      youtubeLink.href = getYouTubeWatchUrl(youtubeId, youtubeUrl);
      youtubeLink.target = "_blank";
      youtubeLink.rel = "noreferrer";

      thumbnail.src = item.image || getYouTubeThumbnailUrl(youtubeId);
      thumbnail.alt = item.name;

      playButton.className = "play-button";
      playButton.textContent = "▶";

      youtubeLink.append(thumbnail, playButton);
      mediaWrap.append(youtubeLink);
    } else {
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.name;
      mediaWrap.append(image);
    }

    body.className = "work-body";
    title.textContent = item.name;
    tags.className = "work-tags";

    categories.forEach((category) => {
      const tag = document.createElement("span");
      tag.textContent = category;
      tags.append(tag);
    });

    body.append(title, tags);
    card.append(mediaWrap, body);
    grid.append(card);
  });

  applyFilter(activeFilter);
}

function applyFilter(category) {
  activeFilter = category;

  filters.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === category);
  });

  document.querySelectorAll(".work-card").forEach((card) => {
    const categories = card.dataset.categories.split(",");
    const shouldShow = category === "all" || categories.includes(category);
    card.classList.toggle("is-hidden", !shouldShow);
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

renderPortfolio();
