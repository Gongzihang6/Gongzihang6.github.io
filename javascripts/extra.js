/*
 * 文件说明：
 * 本文件承载站点的轻量前端增强逻辑。
 *
 * 本次补充优化：
 * 1. 为首页标题逐字动画增加空节点与依赖存在性判断；
 * 2. 避免脚本在不包含 `.ml3` 的页面上抛出异常；
 * 3. 确保后续代码折叠等通用逻辑不会因为前置报错而失效。
 */

// 仅在页面真实存在 `.ml3` 且已加载 `anime` 时启用逐字动画。
var textWrapper = document.querySelector(".ml3");
if (textWrapper && window.anime && typeof window.anime.timeline === "function") {
  textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

  window.anime
    .timeline({ loop: true })
    .add({
      targets: ".ml3 .letter",
      opacity: [0, 1],
      easing: "easeInOutQuad",
      duration: 2250,
      delay: function (_el, i) {
        return 150 * (i + 1);
      }
    })
    .add({
      targets: ".ml3",
      opacity: 0,
      duration: 1000,
      easing: "easeOutExpo",
      delay: 1000
    });
}


//全屏视频
// var video = document.getElementById("video1");
// var isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

// if (isMobile) {
//   video.style.display = "none";
//   video.muted = true;
// } else {
//   video.volume = 0.5; // 或者根据需要设置适当的音量值，例如 0.5 表示 50% 的音量
// }

// 优化
// const container = document.querySelector('.container');
// const boxes = document.querySelectorAll('p');

// // Read a layout property
// const newWidth = container.offsetWidth;

// for (var i = 0; i < boxes.length; i++) {    
//     // Then invalidate layouts with writes.
//     boxes[i].style.width = newWidth + 'px';
// }
// const width = box.offsetWidth;
// box.classList.add('big');

// // When the user clicks on a link/button:
// async function navigateToSettingsPage() {
//   // Capture and visually freeze the current state.
//   await document.documentTransition.prepare({
//     rootTransition: 'cover-up',
//     sharedElements: [element1, element2, element3],
//   });
//   // This is a function within the web app:
//   updateDOMForSettingsPage();
//   // Start the transition.
//   await document.documentTransition.start({
//     sharedElements: [element1, element4, element5],
//   });
//   // Transition complete!
// }
// 优化end








// docs/javascripts/extra.js

/**
 * 自动为长代码块添加折叠功能。
 *
 * MkDocs Material 的代码块有两类常见 DOM：
 * 1. 普通代码块：div.highlight > pre > code
 * 2. 表格行号代码块：table.highlighttable/codehilitetable ... pre > code
 */
function setupCodeFolding() {
  const FOLD_THRESHOLD_LINES = 15;
  const selector = [
    "table.highlighttable",
    "table.codehilitetable",
    "div.highlight",
  ].join(",");
  const processedBlocks = new Set();

  document.querySelectorAll(selector).forEach(candidate => {
    let block = candidate;

    if (candidate.matches("table.highlighttable, table.codehilitetable")) {
      block = candidate.closest("div.highlight") || candidate;
    } else {
      const table = candidate.closest("table.highlighttable, table.codehilitetable");
      if (table && !table.closest("div.highlight")) {
        block = table;
      }
    }

    if (block.matches("table.highlighttable, table.codehilitetable")) {
      let wrapper = block.parentElement;
      if (!wrapper || !wrapper.classList.contains("code-fold-wrapper")) {
        wrapper = document.createElement("div");
        wrapper.className = "code-fold-wrapper";
        block.before(wrapper);
        wrapper.appendChild(block);
      }
      block = wrapper;
    }

    if (processedBlocks.has(block)) return;
    processedBlocks.add(block);

    if (block.dataset.codeFoldReady === "true") return;

    const codeElement = block.querySelector("pre > code");
    if (!codeElement) return;

    const lines = codeElement.textContent.replace(/\n$/, "").split("\n").length;
    if (lines <= FOLD_THRESHOLD_LINES) return;

    block.dataset.codeFoldReady = "true";
    block.classList.add("code-fold-target", "code-collapsed");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "code-fold-button";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("title", "展开代码");
    button.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="icon-expand" aria-hidden="true">
        <path d="M10 4H4c-1.11 0-2 .89-2 2v6h2V6h6V4m10 16h-6v2h6c1.11 0 2-.89 2-2v-6h-2v6M4 20v-6H2v6c0 1.11.89 2 2 2h6v-2H4m10-10V4h-6v2h6v6h2Z"></path>
      </svg>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="icon-collapse" aria-hidden="true">
        <path d="M14 20h6c1.11 0 2-.89 2-2v-6h-2v6h-6v2M4 8V2h6v2H4v6H2V2c0-1.11.89-2 2-2h6v2H4m16 0V2h-6v2h6v6h2V2c0-1.11-.89-2-2-2Z"></path>
      </svg>
      <span class="button-text">展开代码</span>
    `;

    block.prepend(button);

    button.addEventListener("click", () => {
      const isCollapsed = block.classList.toggle("code-collapsed");
      const label = isCollapsed ? "展开代码" : "折叠代码";
      button.setAttribute("aria-expanded", String(!isCollapsed));
      button.setAttribute("title", label);
      button.querySelector(".button-text").textContent = label;
    });
  });
}

document.addEventListener("DOMContentLoaded", setupCodeFolding);

if (typeof document$ !== "undefined") {
  document$.subscribe(setupCodeFolding);
}


