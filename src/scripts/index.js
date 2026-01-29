import '../styles/main.scss';
import { tabs } from './components/tabs';
import { accordion } from './components/accordion';
import { checkupStagesColumns } from './components/checkupStagesColumns';
import { TeamDoctorsSwipers, ReviewsSwipers } from './components/swiper';
document.addEventListener("DOMContentLoaded", function () {
    accordion();
    tabs();
    checkupStagesColumns();
    TeamDoctorsSwipers();
    ReviewsSwipers();
});
