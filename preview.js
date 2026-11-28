// Preview harness — tooling only, NOT part of the shipped extension.
// Emulates what SwarmUI's layout.js does: small-window class, inline panel
// sizes, collapse toggles — so the extension CSS renders truthfully.
let leftShut, bottomShut, smallWindow;
function applyLayout() {
    smallWindow = window.innerWidth < 768 || new URLSearchParams(location.search).get('mobile') === '1';
    document.body.classList.toggle('small-window', smallWindow);
    document.body.classList.toggle('large-window', !smallWindow);
    if (leftShut === undefined) { leftShut = smallWindow; bottomShut = smallWindow; }
    let qp = new URLSearchParams(location.search);
    if (qp.get('drawer') === '1') { leftShut = false; }
    if (qp.get('prompt') === '1') { bottomShut = false; }
    let barTopLeft = leftShut ? '0px' : (smallWindow ? '14rem' : '28rem');
    let barTopRight = smallWindow ? '4rem' : '21rem';
    let sidebar = document.getElementById('input_sidebar');
    let image = document.getElementById('main_image_area');
    let batch = document.getElementById('current_image_batch_wrapper');
    sidebar.style.width = barTopLeft;
    sidebar.style.display = leftShut ? 'none' : '';
    image.style.width = `calc(100vw - ${barTopLeft})`;
    let fixed = bottomShut ? 'calc(3rem + 2.5rem)' : 'calc(3rem + 30vh)';
    sidebar.style.height = `calc(100vh - ${fixed})`;
    image.style.height = `calc(100vh - ${fixed})`;
    batch.style.height = `calc(100vh - ${fixed})`;
    document.getElementById('bottom_bar').style.height = bottomShut ? '2.5rem' : '30vh';
    document.getElementById('t2i-top-split-quickbutton').innerHTML = leftShut ? '&#x21DB;' : '&#x21DA;';
    document.getElementById('t2i-bottom-split-quickbutton').innerHTML = bottomShut ? '&#x290A;' : '&#x290B;';
}
function toggleLeft() { leftShut = !leftShut; applyLayout(); }
function toggleBottom() { bottomShut = !bottomShut; applyLayout(); }
window.addEventListener('resize', applyLayout);
if (new URLSearchParams(location.search).get('theme') === 'povhub') {
    document.head.innerHTML += '<link rel="stylesheet" href="povhub.css">';
    document.head.innerHTML += '<link rel="stylesheet" href="povhub-mobile.css">';
}
applyLayout();
