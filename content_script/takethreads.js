var threadWatch = document.getElementById("watchList");
const tP = document.getElementById("twPrune");
setTimeout(async () => {
	if (!tP.src.includes("post_expand_rotate.gif") || !tP.class == "icon rotateicon" ) {
		await browser.storage.local.get("threads").then((e) => {
		  if(!e.threads) threadMessage();
		  // the reason of why i dont compare storage threads 
		  // and threads in the tw is because they are in different formats
		  // and comparing them would be effortfull, so it may aswell
		  // make a threadMessage or do nothing as well
		})
	}
}, 10);

function compareThreads(e) {
	console.log("comparing");

	for (let i = 0; i < e[0].addedNodes.length; ++i) {
			if (e[0].addedNodes[i].innerHTML != e[0].removedNodes[i].innerHTML)
			  { threadMessage(); return true}
		}
}

const observer = new MutationObserver((e) => {
	if (e[0].addedNodes.length != e[0].removedNodes.length) threadMessage();
	else {
		compareThreads(e);
		return
	}
});

observer.observe(threadWatch, {
  subtree: true,
  childList: true,
});

function threadMessage() {
	console.log("aa");
	let to = threadWatch.querySelectorAll('li');

	let lBoards = []
	let lNreplies = []
	let lPostsLinks = []
	let lArchived = []
	let lResponse = []
	let threads = [to.length];

	for (let i = 0; i < to.length; i++){
	  lBoards[i] = `/${to[i].querySelector("span").getAttribute("data-board")}/`

	  lNreplies[i] = (
		to[i].querySelector("a").className.includes('hasNewReplies') ?
		to[i].querySelector("a").innerText.slice(0, 
		to[i].querySelector("a").innerText.indexOf(' ') 
	  ) : "");

	  lPostsLinks[i] = to[i].querySelector("a").getAttribute("href"); 
	  lArchived[i] = to[i].querySelector("a").className.includes('archivelink') ? true : false;
	  lResponse[i] = false;
	}
  browser.runtime.sendMessage([1, lPostsLinks, lNreplies, lBoards, lArchived, lResponse])
}

// console.log("- takethreads.js -") // prints on site
