
/* =========================================
   ALNOWAB | MAIN JAVASCRIPT
   Research Team & Website Interactions
========================================= */

"use strict";

/* 01 - STUDENTS DATABASE */

const students = [
    {
        number: "01",
        name: "حمدي محمد حمدي",
        title: "تطور المعالجات والحواسيب عبر الزمن",
        description:
            "دراسة تطور المعالجات الإلكترونية ومراحل انتقال الحواسيب من التقنيات القديمة إلى المعالجات الحديثة.",
        page: "student1.html"
    },

    {
        number: "02",
        name: "عمر أحمد عامر",
        title: "التحديات الفيزيائية واستهلاك الطاقة",
        description:
            "استكشاف التحديات الفيزيائية المرتبطة بتصغير المعالجات وعلاقتها باستهلاك الطاقة.",
        page: "student2.html"
    },

    {
        number: "03",
        name: "إياد راضي علي",
        title: "الخدمات الرقمية واستطلاع الرأي",
        description:
            "التعرف على الخدمات الرقمية ودور استطلاعات الرأي في جمع البيانات وتحليلها.",
        page: "student3.html"
    },

    {
        number: "04",
        name: "زياد محمد سيد",
        title: "مقارنة كفاءة الخوادم بين 2010 و2020",
        description:
            "تحليل تطور الخوادم ومقارنة كفاءتها وقدراتها التقنية خلال عقد من الزمن.",
        page: "student4.html"
    },

    {
        number: "05",
        name: "سيف محمد عبد الله",
        title: "دور GPU وTPU في كفاءة الطاقة",
        description:
            "دراسة دور وحدات معالجة الرسوميات ووحدات معالجة الموترات في تحسين الأداء وكفاءة الطاقة.",
        page: "student5.html"
    },

    {
        number: "06",
        name: "ماهر صابر ماهر",
        title: "تصميم موقع الويب والأكواد والعمليات المنطقية",
        description:
            "التعرف على مراحل تصميم الموقع وأهم لغات البرمجة والأكواد والعمليات المنطقية المستخدمة.",
        page: "student6.html"
    }
];


/* 02 - DISPLAY STUDENTS */

function renderStudents() {

    const studentsGrid = document.getElementById("studentsGrid");

    if (!studentsGrid) return;

    studentsGrid.innerHTML = students.map(student => {

        return `
            <article class="student-card">

                <span class="student-number">
                    STUDENT ${student.number}
                </span>

                <h3>${student.name}</h3>

                <p class="student-title">
                    ${student.title}
                </p>

                <p>
                    ${student.description}
                </p>

                <a
                    href="${student.page}"
                    class="student-link"
                    aria-label="استكشف بحث ${student.name}"
                >
                    استكشف البحث
                    <span>←</span>
                </a>

            </article>
        `;

    }).join("");

}


/* 03 - SMOOTH SCROLLING */

function activateSmoothScrolling() {

    const links = document.querySelectorAll(
        'a[href^="#"]'
    );

    links.forEach(link => {

        link.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}


/* 04 - REVEAL ANIMATIONS */

function activateRevealAnimations() {

    const elements = document.querySelectorAll(
        ".axis-card, .student-card, .research-question-card, .about-content"
    );

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


/* 05 - CURRENT YEAR */

function updateFooterYear() {

    const yearElement = document.querySelector(
        ".footer-content p span"
    );

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

}


/* 06 - INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {

    renderStudents();

    activateSmoothScrolling();

    activateRevealAnimations();

    updateFooterYear();

    console.log("ALNOWAB Website is ready.");

});
