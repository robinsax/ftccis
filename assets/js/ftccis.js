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
    function update() {
        var content = document.querySelector('.homepage-content');
        var decor = document.querySelector('.ftccis-decor');
        var rect = content.getBoundingClientRect();

        decor.setAttribute('style', 'top: ' + Math.max(rect.top, 0) + 'px');
    };
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    update();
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
}
