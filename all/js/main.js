    // Author Information AHMED AL-SORORI
    // gmail:e.ahmedal.sorori@gmail.com
    // Mobile Navigation Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('#mobile-menu a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });

    // WhatsApp Modal Logic
    const waModal = document.getElementById('whatsapp-modal');

    function openWhatsappModal() {
    
      waModal.classList.remove('hidden');
    
      // Hide mobile drawer if open
      mobileMenu.classList.add('hidden');
    }

    function closeWhatsappModal() {
      waModal.classList.add('hidden');
    }

    // Close Modal on clicking outside of content
    waModal.addEventListener('click', (e) => {
      if (e.target === waModal) {
        closeWhatsappModal();
      }
    });

    // Handle Form Submit and Redirect to WhatsApp
    function handleWhatsappSubmit(event) {
      event.preventDefault();
      
      const name = document.getElementById('wa-name').value;
      const service = document.getElementById('wa-service').value;
      const branch = document.getElementById('wa-branch').value;
      const pain = document.querySelector('input[name="pain"]:checked')?.value || "غير محدد";
      const notes = document.getElementById('wa-notes').value;
     if(branch === "1"){
      let phone = "967777702150"; // رقم فرع مدينة الشرق
     }else if(branch === "2"){
      let phone = "967776776652"; // رقم فرع صنعاء
     }else if(branch ==="3"){
      let phone ="967783148613"; // فرع عتمة الحكومة 
     }else if(branch ==="3"){
      let phone ="967774854555"; // فرع عتمة الميدان 
     }

      // Message Template
      let text = `مرحباً عيادات السروري لطب الأسنان 👋🏼\nأرغب في حجز موعد مستعجل:\n\n`;
      text += `👤 *الاسم:* ${name}\n`;
      text += `🦷 *نوع الحجز:* ${service}\n`;
      text += `📍 *الفرع:* ${branch}\n`;
      text += `⚡ *هل يوجد ألم:* ${pain}\n`;
      if (notes.trim() !== "") {
        text += `📝 *ملاحظات:* ${notes}\n`;
      }

      // Encode URL & Redirect
      const encodedText = encodeURIComponent(text);
      const waUrl = `https://wa.me/${phone}?text=${encodedText}`;

      window.open(waUrl, '_blank');
      closeWhatsappModal();
    }
//خاص بالصور في الراس الصفحة 
    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    window.addEventListener('scroll', () => {
      const statsSection = document.querySelector('.counter');
      if (!statsSection) return;
      
      const pos = statsSection.getBoundingClientRect().top;
      const winHeight = window.innerHeight;

      if (pos < winHeight && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          let count = 0;
          const speed = target / 50;

          const updateCount = () => {
            count += speed;
            if (count < target) {
              counter.innerText = Math.ceil(count);
              setTimeout(updateCount, 30);
            } else {
              counter.innerText = target;
            }
          };
          updateCount();
        });
      }
    });
    document.addEventListener('DOMContentLoaded', () => {
    const img1 = document.getElementById('slider-img-1');
    const img2 = document.getElementById('slider-img-2');
    
    let isImg1Visible = true;

    // 10000 مللي ثانية = 10 ثوانٍ
    setInterval(() => {
      if (isImg1Visible) {
        // إخفاء الأولى وإظهار الثانية
        img1.classList.remove('opacity-100');
        img1.classList.add('opacity-0');
        
        img2.classList.remove('opacity-0');
        img2.classList.add('opacity-100');
      } else {
        // إخفاء الثانية وإظهار الأولى
        img2.classList.remove('opacity-100');
        img2.classList.add('opacity-0');
        
        img1.classList.remove('opacity-0');
        img1.classList.add('opacity-100');
      }
      // عكس الحالة
      isImg1Visible = !isImg1Visible;
    }, 5000); 
  });
/*===========’Show  Message Send Email Send-Sucessful -> Show Message To Show To-Page   ================ */
document.addEventListener('DOMContentLoaded', function () {
    const bookingForm = document.getElementById('bookingForm');
    const alertBox = document.getElementById('formAlert');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');

    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault(); // منع إعادة تحميل الصفحة التقليدي

        // إخفاء وإعادة ضبط مربع التنبيهات
        alertBox.classList.add('hidden');
        alertBox.className = 'hidden mb-4 p-4 rounded-xl text-sm font-bold transition-all';

        // تغيير حالة الزر أثناء معالجة الطلب
        submitBtn.disabled = true;
        btnText.textContent = 'جاري إرسال الطلب...';

        // إرسال البيانات عبر API باستخدام Fetch
        fetch(bookingForm.action, {
            method: 'POST',
            body: new FormData(bookingForm),
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // في حالة نجاح الإرسال
                alertBox.textContent = '✓ تم إرسال طلب الحجز بنجاح! سنتواصل معك قريباً لتأكيد الموعد.';
                alertBox.classList.remove('hidden');
                alertBox.classList.add('bg-emerald-100', 'text-emerald-800', 'border', 'border-emerald-300');
                
                bookingForm.reset(); // تفريغ الخانات بعد الإرسال
            } else {
                throw new Error('حدثت مشكلة أثناء الإرسال');
            }
        })
        .catch(error => {
            // في حالة حدث خرد/فشل بالإرسال
            alertBox.textContent = '✕ عذراً، تعذر إرسال الطلب حالياً. يرجى التأكد من اتصال الإنترنت أو المحاولة لاحقاً.';
            alertBox.classList.remove('hidden');
            alertBox.classList.add('bg-red-100', 'text-red-800', 'border', 'border-red-300');
        })
        .finally(() => {
            // إعادة الزر لوضعه الطبيعي
            submitBtn.disabled = false;
            btnText.textContent = 'إرسال طلب الحجز';
        });
    });
});