import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements AfterViewInit {

  ngAfterViewInit(): void {

    // Turn pages when clicking next/prev buttons
    const pageTurnBtn = document.querySelectorAll('.nextprev-btn');

    pageTurnBtn.forEach((el, index) => {
      el.addEventListener('click', () => {

        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId!);

        if (pageTurn?.classList.contains('turn')) {
          pageTurn.classList.remove('turn');

          setTimeout(() => {
            (pageTurn as HTMLElement).style.zIndex = `${20 - index}`;
          }, 500);

        } else if (pageTurn) {
          pageTurn.classList.add('turn');

          setTimeout(() => {
            (pageTurn as HTMLElement).style.zIndex = `${20 + index}`;
          }, 500);
        }
      });
    });


    // Contact me button
    const pages = document.querySelectorAll('.book-page.page-right');
    const contactMeBtn = document.querySelector('.btn.contact-me');

    contactMeBtn?.addEventListener('click', () => {

      pages.forEach((page, index) => {

        setTimeout(() => {
          page.classList.add('turn');

          setTimeout(() => {
            (page as HTMLElement).style.zIndex = `${20 + index}`;
          }, 500);

        }, (index + 1) * 200 + 100);

      });

    });


    // Reverse index function
    let totalPages = pages.length;
    let pageNumber = 0;

    const reverseIndex = () => {
      pageNumber--;

      if (pageNumber < 0) {
        pageNumber = totalPages - 1;
      }
    };


    // Back profile button
    const backProfileBtn = document.querySelector('.back-profile');

    backProfileBtn?.addEventListener('click', () => {

      pages.forEach((_, index) => {

        setTimeout(() => {

          reverseIndex();

          pages[pageNumber].classList.remove('turn');

          setTimeout(() => {

            reverseIndex();

            (pages[pageNumber] as HTMLElement).style.zIndex =
              `${10 + index}`;

          }, 500);

        }, (index + 1) * 200 + 100);

      });

    });


    // Opening animation
    const coverRight = document.querySelector('.cover.cover-right');
    const pageLeft = document.querySelector('.book-page.page-left');


    setTimeout(() => {
      coverRight?.classList.add('turn');
    }, 2100);


    setTimeout(() => {
      if (coverRight) {
        (coverRight as HTMLElement).style.zIndex = '-1';
      }
    }, 2800);


    setTimeout(() => {
      if (pageLeft) {
        (pageLeft as HTMLElement).style.zIndex = '20';
      }
    }, 3200);


    // Open all right pages
    pages.forEach((_, index) => {

      setTimeout(() => {

        reverseIndex();

        pages[pageNumber].classList.remove('turn');

        setTimeout(() => {

          reverseIndex();

          (pages[pageNumber] as HTMLElement).style.zIndex =
            `${10 + index}`;

        }, 500);

      }, (index + 1) * 200 + 2100);

    });

  }
}