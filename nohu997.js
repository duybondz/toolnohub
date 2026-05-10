// ==UserScript==
// @name         AUTO FILL FFSB (IPHONE - FINAL)
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Tool tự động điền + Auto Thu nhỏ + Custom Chat ID
// @author       DuyBondz08
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // --- CẤU HÌNH KHÁCH HÀNG (QUAN TRỌNG) ---
    
    // 1. Chat ID riêng của khách (Sẽ ghi đè ID cứng trong tool)
    // Lưu ý: Tên biến phải chính xác là __FFSB_CHAT_ID
    window.__FFSB_CHAT_ID = "7937236111"; 
    
    // 2. Tự động thu nhỏ thành nút bấm khi mở web (true = có, false = không)
    window.__START_MINIMIZED = true;

    // --- LINK FILE GỐC ---
    // Thêm ?v=time để tránh cache cũ
    const SCRIPT_UI_URL = "https://cholibenohu.surge.sh/nohu.js?v=" + Date.now();

    // --- LOGIC NẠP TOOL ---
    function initTool() {
        if (document.getElementById('_ffsb')) return;
        
        console.log("🚀 iPhone đang nạp Tool...");
        var s = document.createElement('script');
        s.src = SCRIPT_UI_URL;
        document.head.appendChild(s);
    }

    // Chờ web load xong thì hiện tool
    window.addEventListener('load', function() {
        setTimeout(initTool, 1000);
    });
    
    // Fallback dự phòng
    setTimeout(initTool, 2000);

})();