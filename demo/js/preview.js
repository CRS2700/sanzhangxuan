/* ============================================================
   三丈宣测试页 · 本地预览交互
   只模拟 Wikidot 前端原本提供的交互：
   - YUI 选项卡切换
   - collapsible-block 折叠 / 展开
   - 评分组件 + / - / 取消（演示计数）
   不依赖任何外部脚本。
   ============================================================ */
(function () {
	"use strict";

	/* ---------- YUI 选项卡 ---------- */
	var navsets = document.querySelectorAll(".yui-navset");
	for (var s = 0; s < navsets.length; s++) {
		(function (navset) {
			var tabItems = navset.querySelectorAll(".yui-nav > li");
			var panes = navset.querySelectorAll(".yui-content > div");
			if (!tabItems.length || !panes.length) return;
			function selectTab(index) {
				for (var i = 0; i < tabItems.length; i++) {
					if (i === index) {
						tabItems[i].className = tabItems[i].className.replace(/\bselected\b/g, "") + " selected";
					} else {
						tabItems[i].className = tabItems[i].className.replace(/\bselected\b/g, "");
					}
				}
				for (var j = 0; j < panes.length; j++) {
					panes[j].style.display = (j === index) ? "block" : "none";
				}
			}
			for (var k = 0; k < tabItems.length; k++) {
				(function (index, item) {
					var link = item.querySelector("a");
					if (!link) return;
					link.addEventListener("click", function (event) {
						event.preventDefault();
						selectTab(index);
					});
				})(k, tabItems[k]);
			}
			selectTab(0);
		})(navsets[s]);
	}

	/* ---------- collapsible-block ---------- */
	document.addEventListener("click", function (event) {
		var target = event.target;
		var link = null;
		while (target && target !== document) {
			if (target.className && (" " + target.className + " ").indexOf(" collapsible-block-link ") !== -1) {
				link = target;
				break;
			}
			target = target.parentNode;
		}
		if (!link) return;
		var block = link;
		while (block && block !== document && !(block.className && (" " + block.className + " ").indexOf(" collapsible-block ") !== -1)) {
			block = block.parentNode;
		}
		if (!block || block === document) return;
		var folded = block.querySelector(".collapsible-block-folded");
		var unfolded = block.querySelector(".collapsible-block-unfolded");
		if (!folded || !unfolded) return;
		if (link.href && link.href.indexOf("javascript:") !== 0) return;
		event.preventDefault();
		var isOpen = unfolded.style.display !== "none" && unfolded.style.display !== "";
		if (!isOpen && unfolded.style.display === "") {
			/* 样式表没给初始值时的判断：折叠链接在 folded 里视为未展开 */
			isOpen = !folded.contains(link);
		} else {
			isOpen = unfolded.style.display !== "none";
		}
		if (isOpen) {
			unfolded.style.display = "none";
			folded.style.display = "block";
		} else {
			folded.style.display = "none";
			unfolded.style.display = "block";
		}
	});

	/* ---------- 评分组件（仅演示） ---------- */
	var rating = document.getElementById("szx-rating");
	if (rating) {
		var score = 12;
		var numberEl = rating.querySelector(".rate-points .number");
		function paint() {
			if (!numberEl) return;
			numberEl.textContent = (score > 0 ? "+" : "") + score;
		}
		rating.addEventListener("click", function (event) {
			var target = event.target;
			while (target && target !== rating) {
				if (target.tagName === "A") break;
				target = target.parentNode;
			}
			if (!target || target === rating) return;
			var holder = target.parentNode;
			if (!holder || !holder.className) return;
			if (holder.className.indexOf("rateup") !== -1) {
				score++;
				event.preventDefault();
			} else if (holder.className.indexOf("ratedown") !== -1) {
				score--;
				event.preventDefault();
			} else if (holder.className.indexOf("cancel") !== -1) {
				score = 0;
				event.preventDefault();
			}
			paint();
		});
		paint();
	}
})();
