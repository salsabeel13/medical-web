
// تحديد العناصر
const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
const body = document.querySelector('body');

function mobileNavToogle() {
    body.classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x'); // تبديل الأيقونة
}

// التأكد من وجود الزر قبل إضافة الحدث
if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
}

// إغلاق القائمة عند الضغط على أي رابط بداخلها
document.querySelectorAll('#navmenu a').forEach(navLink => {
    navLink.addEventListener('click', () => {
        if (body.classList.contains('mobile-nav-active')) {
            mobileNavToogle();
        }
    });
});