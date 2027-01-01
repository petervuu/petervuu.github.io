const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  progress.style.transform = 'scaleX(' + fraction + ')';
}
window.addEventListener('scroll', updateProgress, {passive:true});
new ResizeObserver(updateProgress).observe(document.body);
updateProgress();

const checkWidth = new ResizeObserver(entries => {
  for (const {target} of entries) {
    const wide = target.scrollWidth > target.clientWidth + 1;
    target.toggleAttribute('data-wide', wide);
    if (wide) target.tabIndex = 0;
    else target.removeAttribute('tabindex');
  }
});
document.querySelectorAll('.post-scroll').forEach(box => checkWidth.observe(box));

// Local file previews cannot supply the HTTP referrer that YouTube requires.
const cover = document.querySelector('.video-cover');
if (cover && location.protocol !== 'file:') {
  cover.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = document.createElement('iframe');
    player.title = 'VR-H5-D carrying a battery jig';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = cover.dataset.embed + '?autoplay=1';
    cover.replaceWith(player);
    player.focus();
  });
}

const support = document.querySelector('.coffee');
const copyButton = support.querySelector('button');
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = support.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(support.querySelector('.recipient').textContent.trim());
      status.textContent = 'Email copied. Paste it into PayPal to choose an amount.';
    } catch {
      status.textContent = 'Select the email above and copy it manually.';
    }
  });
}
