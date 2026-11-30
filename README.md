# xieger
<img src="https://i.ibb.co/xqcJBG78/xiegerbanner.png"/>

Source code of a extension that gives information from sites saved threads and displays them in a startpage

You should have a startpage in a folder named hub, to access the thread data you could use
<code>
window.addEventListener("message", (e) => {
	if (e.source !== window || e.data?.type !== "TO_ELF") return;
	window.tData = e.data.data.threads;
    // you could also call code here to inject information directly on start
})
</code>
