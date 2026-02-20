// Mobil menyunu açmaq/bağlamaq
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const dropdownBtn = document.getElementById('mobile-dropdown-btn');
const dropdownContent = document.getElementById('mobile-dropdown-content');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Mobil dropdown-u açmaq (boyunu böyütmək)
dropdownBtn.addEventListener('click', () => {
    dropdownContent.classList.toggle('open');
    const icon = dropdownBtn.querySelector('i');
    icon.classList.toggle('fa-chevron-up');
    icon.classList.toggle('fa-chevron-down');
});


const trendingGrid = document.getElementById('trending-grid');
trendingData.forEach(item => {
    trendingGrid.innerHTML += `
            <div class="group cursor-pointer">
                <div class="relative h-[350px] rounded-lg overflow-hidden mb-4">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                    <div class="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">${item.episodes}</div>
                    <div class="absolute bottom-3 left-3 flex space-x-2 text-[10px] font-bold">
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-comment text-red-500 mr-1"></i> ${item.comments}</span>
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-eye text-red-500 mr-1"></i> ${item.views}</span>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2 mb-2">
                    ${item.tags.map(tag => `<span class="text-[9px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded-full uppercase">${tag}</span>`).join('')}
                </div>
                <h3 class="text-sm font-bold hover:text-red-500 transition leading-snug line-clamp-2">
                    ${item.title}
                </h3>
            </div>
        `;
});

// Sağ tərəfi doldurmaq (Top Views)
const topViewsList = document.getElementById('top-views-list');
topViewsData.forEach(item => {
    topViewsList.innerHTML += `
            <div class="relative h-[190px] rounded-lg overflow-hidden group cursor-pointer mb-4">
                <img src="${item.image}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div class="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">${item.episodes}</div>
                <div class="absolute top-4 right-4 bg-black/40 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
                    <i class="fa-solid fa-eye text-red-500 mr-1"></i> ${item.views}
                </div>
                <h4 class="absolute bottom-4 left-4 right-4 text-sm font-bold leading-tight group-hover:text-red-500 transition">
                    ${item.title}
                </h4>
            </div>
        `;
});


// Popular Shows doldurmaq
const popularGrid = document.getElementById('popular-grid');
popularData.forEach(item => {
    popularGrid.innerHTML += `
            <div class="group cursor-pointer">
                <div class="relative h-[350px] rounded-lg overflow-hidden mb-4">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                    <div class="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">${item.episodes}</div>
                    <div class="absolute bottom-3 left-3 flex space-x-2 text-[10px] font-bold">
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-comment text-red-500 mr-1"></i> ${item.comments}</span>
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-eye text-red-500 mr-1"></i> ${item.views}</span>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2 mb-2">
                    ${item.tags.map(tag => `<span class="text-[9px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded-full uppercase">${tag}</span>`).join('')}
                </div>
                <h3 class="text-sm font-bold hover:text-red-500 transition leading-snug line-clamp-2">${item.title}</h3>
            </div>
        `;
});

// Recent Comments doldurmaq
const commentsList = document.getElementById('recent-comments-list');
commentData.forEach(item => {
    commentsList.innerHTML += `
            <div class="flex gap-4 group cursor-pointer">
                <div class="w-24 h-28 flex-shrink-0 overflow-hidden rounded-md">
                    <img src="${item.image}" class="w-full h-full object-cover group-hover:scale-105 transition">
                </div>
                <div class="flex flex-col justify-center">
                    <div class="flex flex-wrap gap-1 mb-1">
                        <span class="text-[10px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded-full uppercase">Active</span>
                        <span class="text-[10px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded-full uppercase">Movie</span>
                    </div>
                    <h4 class="text-xs font-bold hover:text-red-500 transition mb-1 leading-tight">${item.title}</h4>
                    <span class="text-[10px] text-gray-500"><i class="fa-solid fa-eye mr-1"></i> ${item.views}</span>
                </div>
            </div>
        `;
});

const recentlyGrid = document.getElementById('recently-added-grid');

recentlyAddedData.forEach(item => {
    recentlyGrid.innerHTML += `
            <div class="group cursor-pointer">
                <div class="relative h-[350px] rounded-lg overflow-hidden mb-4">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                    <div class="absolute top-4 left-4 bg-red-500 text-white text-[11px] font-bold px-3 py-1 rounded-sm">
                        ${item.episodes}
                    </div>
                    <div class="absolute bottom-4 left-4 flex space-x-3 text-[11px] font-bold">
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-comment text-red-500 mr-1"></i> ${item.comments}</span>
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-eye text-red-500 mr-1"></i> ${item.views}</span>
                    </div>
                </div>
                <div class="flex space-x-2 mb-2">
                    ${item.tags.map(tag => `<span class="text-[10px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded-full uppercase font-bold">${tag}</span>`).join('')}
                </div>
                <h3 class="text-lg font-bold hover:text-red-500 transition leading-snug">
                    ${item.title}
                </h3>
            </div>
        `;
});

const liveActionGrid = document.getElementById('live-action-grid');

liveActionData.forEach(item => {
    liveActionGrid.innerHTML += `
            <div class="group cursor-pointer">
                <div class="relative h-[350px] rounded-lg overflow-hidden mb-4">
                    <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                    <div class="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">${item.episodes}</div>
                    <div class="absolute bottom-3 left-3 flex space-x-2 text-[10px] font-bold">
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-comment text-red-500 mr-1"></i> ${item.comments}</span>
                        <span class="bg-black/60 px-2 py-0.5 rounded-sm"><i class="fa-solid fa-eye text-red-500 mr-1"></i> ${item.views}</span>
                    </div>
                </div>
                <div class="flex flex-wrap gap-2 mb-2">
                    ${item.tags.map(tag => `<span class="text-[9px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded-full uppercase font-bold">${tag}</span>`).join('')}
                </div>
                <h3 class="text-sm font-bold hover:text-red-500 transition leading-snug line-clamp-2">${item.title}</h3>
            </div>
        `;
});