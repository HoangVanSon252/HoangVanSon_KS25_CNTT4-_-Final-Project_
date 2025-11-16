// Lấy các element
const themeSwitch = document.getElementById('theme-switch');
const htmlElement = document.documentElement;

// Kiểm tra theme đã lưu trong localStorage hoặc preference của hệ thống
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        themeSwitch.checked = true;
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        themeSwitch.checked = false;
        htmlElement.setAttribute('data-theme', 'light');
    }
}

// Xử lý sự kiện khi toggle switch được click
themeSwitch.addEventListener('change', function() {
    if (this.checked) {
        // Chuyển sang chế độ tối
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        // Chuyển sang chế độ sáng
        htmlElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});

// Lắng nghe sự thay đổi theme từ hệ thống
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
        if (e.matches) {
            themeSwitch.checked = true;
            htmlElement.setAttribute('data-theme', 'dark');
        } else {
            themeSwitch.checked = false;
            htmlElement.setAttribute('data-theme', 'light');
        }
    }
});

// Khởi tạo theme khi trang load
document.addEventListener('DOMContentLoaded', initTheme);

let bannerBtn = document.getElementById("banner-btn");
bannerBtn.onclick = function() {
    bannerBtn.style.display = "none";
    let slogan = document.getElementById("slogan");
    slogan.style.display = "none";
    let homePage = document.querySelector(".home-page");
    homePage.style.display = "block";
    homePage.style.animation = "translateIn 0.7s ease-out forwards";
    let textParagraphs = document.querySelectorAll(".text-content p");
    textParagraphs.forEach((p, index) => {
        p.style.animation = `slideInFromLeft 1s ease-out ${index * 0.2}s forwards`;
        p.style.opacity = "0";
        p.style.transform = "translateX(-70px)";
    });
}


// 1. Tạo một biến để đánh dấu xem đã chạy hiệu ứng chưa
let daHienThi = false; 

window.addEventListener('scroll', function() {
    let firmly = document.getElementById("firmly");
    if (window.scrollY > 800 && !daHienThi) {
        firmly.style.display = "block"; 
        firmly.style.animation = "fadeIn 1s ease-in-out forwards";
        daHienThi = true; 
    }
    let textParagraphs = document.querySelectorAll(".text-content-2 p");
    if(window.scrollY > 5 ) {
    textParagraphs.forEach((p, index) => {
        p.style.animation = `slideInFromLeft 1s ease-out ${index * 0.2}s forwards`;
        p.style.opacity = "0";
        p.style.transform = "translateX(-70px)";
    });
    }
});

let btnGratitude = document.getElementById("btn-gratitude");
let gratitudeSection = document.getElementById("gratitude");
let modal = document.getElementById("modal-gratitude");
btnGratitude.onclick = function() {
    gratitudeSection.style.display = "none";
    modal.style.display = "block";
    modal.style.animation = "fadeIn 0.5s ease-out forwards";
    modal.style.backdropFilter = "blur(5px)";
}
let closeModalBtn = document.getElementById("close-modal");
closeModalBtn.onclick = function() {
    modal.style.display = "none";
    gratitudeSection.style.display = "block";
    gratitudeSection.style.display = "flex";
    gratitudeSection.style.animation = "fadeIn 0.5s ease-out forwards";
}

let sendBtn = document.getElementById("btn-modal");
let textarea = document.getElementById("text-modal");
let inputName = document.getElementById("input-modal");
let validateSpans = document.querySelectorAll(".validate");
sendBtn.onclick = function() {
    if(textarea.value.trim() === "" || inputName.value.trim() === "") {
        validateSpans[0].textContent = inputName.value.trim() === "" ? "Vui lòng nhập tên người thầy/cô!" : "";
        validateSpans[1].textContent = textarea.value.trim() === "" ? "Vui lòng nhập lời nhắn!" : "";
    } else {
        modal.style.display = "none";
        gratitudeSection.style.display = "block";
        gratitudeSection.style.display = "flex";
        gratitudeSection.style.animation = "fadeIn 0.5s ease-out forwards";
        textarea.value = "";
        inputName.value = "";
        alert("Đã gửi Thầy/Cô yêu quý thành công!");
        return;
    }
}

const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = "flex";
    } else {
        backToTopBtn.style.display = "none";
    }
});

backToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});