// Authors can append Telegram and VK addresses to the end of their Ghost bio.
(() => {
    const links = document.querySelector('[data-author-links]');
    if (!links) return;

    const networks = new Map([
        ['t.me', 'Telegram'], ['telegram.me', 'Telegram'],
        ['vk.com', 'ВКонтакте'], ['vk.ru', 'ВКонтакте']
    ]);

    function socialProfile(value) {
        if (!/^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me|vk\.com|vk\.ru)\//i.test(value)) return null;
        try {
            const url = new URL(value.replace(/^(?:https?:\/\/)?/i, 'https://'));
            const label = networks.get(url.hostname.replace(/^www\./, ''));
            if (label && url.pathname.length > 1) return {url, label};
        } catch {
            // Keep an invalid address in the biography as written.
        }
        return null;
    }

    const website = links.querySelector('[data-author-website]');
    const mainProfile = website && socialProfile(website.href);
    if (mainProfile) website.textContent = mainProfile.label;

    const bio = document.querySelector('[data-author-bio]');
    if (!bio) return;

    let text = bio.textContent.trimEnd();
    const profiles = [];
    while (text) {
        const lastWord = text.match(/\S+$/);
        const profile = lastWord && socialProfile(lastWord[0]);
        if (!profile) break;
        profiles.unshift(profile);
        text = text.slice(0, lastWord.index).trimEnd();
    }
    if (!profiles.length) return;

    const seen = new Set(mainProfile ? [mainProfile.url.href] : []);
    for (const {url, label} of profiles) {
        if (seen.has(url.href)) continue;
        seen.add(url.href);
        const link = document.createElement('a');
        link.href = url.href;
        link.textContent = label;
        link.target = '_blank';
        link.rel = 'noopener';
        links.append(link);
    }
    bio.textContent = text;
    bio.hidden = !text;
})();
