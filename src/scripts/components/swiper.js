import Swiper from 'swiper';
import { Pagination, Navigation } from 'swiper/modules';

export function TeamDoctorsSwipers() {
    document.querySelectorAll('.team-doctors__swiper').forEach((el) => {
        new Swiper(el, {
            modules: [Navigation, Pagination],
            spaceBetween: 20,
            slidesPerView: 1,
            centeredSlides: true,

            breakpoints: {
                768: {
                    slidesPerView: 3,
                    centeredSlides: false,

                },
                1028: {
                    slidesPerView: 5,
                    centeredSlides: false,
                }
            },
            pagination: {
                el: ".team-doctors__swiper-pagination",
                clickable: true,
            },
            navigation: {
                prevEl: ".team-doctors__swiper-button-prev",
                nextEl: ".team-doctors__swiper-button-next"
            }
        });
    });
}


export function ReviewsSwipers() {
    document.querySelectorAll('.reviews__swiper').forEach((el) => {
        const slidesCount = el.querySelectorAll('.swiper-slide').length;
        const navWrapper = el.querySelector('.reviews__swiper-navigation');
        if (slidesCount <= 1 && navWrapper) {
            navWrapper.style.setProperty('display', 'none', 'important');
        }

        const isTwoPerView = el.closest('.reviews')?.classList.contains('reviews--slidesPerView-2');

        const breakpoints = isTwoPerView
            ? {
                768: { slidesPerView: 2, centeredSlides: false },
                1028: { slidesPerView: 2, centeredSlides: false },
            }
            : {
                768: { slidesPerView: 2, centeredSlides: false },
                1028: { slidesPerView: 3, centeredSlides: false },
            };

        new Swiper(el, {
            modules: [Navigation, Pagination],
            spaceBetween: 20,
            slidesPerView: 1,
            centeredSlides: true,
            breakpoints,
            pagination: {
                el: ".reviews__swiper-pagination",
                clickable: true,
            },
            navigation: {
                prevEl: ".reviews__swiper-button-prev",
                nextEl: ".reviews__swiper-button-next"
            }
        });
    });


}
