// Style donate box.
var kgButtons = document.querySelectorAll('.kg-btn');

let first = true;
for (var i = 0; i < kgButtons.length; i++) {
    if (kgButtons[i].innerHTML.indexOf('Donate Now') < 0) continue;

    var group = document.createElement('div');
    group.className = 'ftccis-donate-group';

    var button = kgButtons[i].parentElement;
    var p = button.previousElementSibling;
    var img = p.previousElementSibling;

    group.innerHTML = p.innerHTML;
    group.prepend(button);
    group.prepend(img);

    p.parentElement.replaceChild(group, p);

    if (!first) {
        var sep = document.createElement('div');
        sep.className = 'ftccis-donate-separator';
        sep.innerHTML = 'OR';
        group.parentElement.insertBefore(sep, group);
    }
    first = false;
}

// Style blockquotes.
var quotes = document.querySelectorAll('blockquote');
var splits = ['--', '–', '—'];
for (var i = 0; i < quotes.length; i++) {
    var text = quotes[i].innerHTML;

    for (var j = 0; j < splits.length; j++) {
        if (text.indexOf(splits[j]) >= 0) {
            var split = text.split(splits[j]);
            quotes[i].innerHTML = split[0] + '<span> — ' + split[1] + '</span>';
            break;
        }
    }
}

// Setup fancy presentations.
if (window.location.pathname == '/') {
    // Decor.
    function update() {
        var content = document.querySelector('.homepage-content');
        var decor = document.querySelector('.ftccis-decor');
        var rect = content.getBoundingClientRect();

        decor.setAttribute('style', 'top: ' + Math.max(rect.top, 0) + 'px');
    };
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    setInterval(update, 200);
    update();

    // Onfold reveal.
    var onfoldImg = document.querySelector('#onfold-img');
    var imgState = false;
    function toggleOpacity() {
        imgState = !imgState;
        if (window.scrollY > 50) imgState = true;

        onfoldImg.setAttribute(
            'style',
            'opacity: ' + (imgState ? 1 : 0.5) + ';' + 'top: ' + (imgState ? 0 : 10) + 'px'
        );
        setTimeout(toggleOpacity, imgState ? 2000 : 700);
    }

    var onfoldEls = [document.querySelector('#onfold-a'), document.querySelector('#onfold-b')];
    var i = 0;
    var j = 0;
    var speed = 300;
    function typeOnfold() {
        if (j >= onfoldEls[i].children.length) {
            j = 0;
            i++;
            if (i >= onfoldEls.length) {
                setTimeout(toggleOpacity, 1000);
                return;
            }

            setTimeout(typeOnfold, speed * 3);
            return;
        }

        onfoldEls[i].children[j].setAttribute('style', 'opacity: 1;');

        j++;
        setTimeout(typeOnfold, speed);
    }
    setTimeout(typeOnfold, 1000);

    // Leaders.
    var leaders = document.querySelectorAll('.ftccis-home-leader');
    function updateLeaders() {
        for (var i = 0; i < leaders.length; i++) {
            var leader = leaders[i];
            var rect = leader.getBoundingClientRect();
            var visible = rect.top < (window.innerHeight - 200);
            if (visible) {
                leader.setAttribute('style', 'left: 0px; right: 0px; opacity: 1;');
            }
            else {
                leader.removeAttribute('style');
            }
        }
    }

    window.addEventListener('scroll', updateLeaders);
    window.addEventListener('resize', updateLeaders);
    setInterval(updateLeaders, 200);
    updateLeaders();
}
else {
    function update () {
        var banner = document.querySelector('.ftccis-banner-image');

        let bannerSlide = (window.scrollY * (window.innerHeight / window.innerWidth) * 4);
        var bannerSlideAccelPoint = window.innerWidth * 0.45;
        if (bannerSlide > bannerSlideAccelPoint) {
            bannerSlide = bannerSlideAccelPoint + (bannerSlide - bannerSlideAccelPoint) * 3;
        }
        banner.setAttribute(
            'style',
            'left: calc(50% - ' + bannerSlide + 'px);'
        );

        var header = document.querySelector('.ftccis-header');
        header.setAttribute(
            'style',
            'background-color: rgba(42, 82, 50, ' + Math.min(1.0, window.scrollY / 120) + ')'
        );

        var more = document.querySelector('.ftccis-page-subnav-more');
        if (more) {
            var list = more.querySelector('.ftccis-page-subnav-more-list');
            var bounds = more.getBoundingClientRect();
            if (bounds.right < 340) {
                list.setAttribute(
                    'style',
                    'right: -' + (340 - bounds.right) + 'px'
                );
            }
            else {
                list.setAttribute('style', '');
            }
        }
    };
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    update();

    function alphabetBook() {
        var el = document.querySelector('#alphabet-img');
        if (!el) return;

        var next = document.querySelector('#alphabet-next');
        var prev = document.querySelector('#alphabet-prev');

        var pageI = 0;
        function updateImage() {
            el.src = '/assets/img/alphabet/' + (pageI + 1) + '.jpg';

            if (pageI >= 73) {
                next.setAttribute('class', 'disabled');
            }
            else {
                next.setAttribute('class', '');
            }

            if (pageI <= 0) {
                prev.setAttribute('class', 'disabled');
            }
            else {
                prev.setAttribute('class', '');
            }
        }

        next.addEventListener('click', () => {
            if (next.getAttribute('class') == 'disabled') return;
            pageI++;
            updateImage();
        });
        prev.addEventListener('click', () => {
            if (prev.getAttribute('class') == 'disabled') return;
            pageI--;
            updateImage();
        });
    }
    alphabetBook();
}
