const fades = document.querySelectorAll('.fade');

function aparecer() {

  fades.forEach(element => {

    const top = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if(top < windowHeight - 100){
      element.classList.add('show');
    }

  });

}

window.addEventListener('scroll', aparecer);

aparecer();