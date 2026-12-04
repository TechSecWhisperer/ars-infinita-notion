(function(){
        "use strict";
        var $ = function(s, c){ return (c||document).querySelector(s); };
        var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
        var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        /* ---------- Toast ---------- */
        var toast = $("#toast"), toastTimer = null;
        function showToast(msg){
          toast.textContent = msg;
          toast.classList.add("show");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2600);
        }

        /* ---------- Copy helper ---------- */
        function copyText(text, btn, doneLabel){
          function done(){
            if(btn){
              var old = btn.textContent;
              btn.textContent = doneLabel || "Copied ✓";
              btn.classList.add("done");
              setTimeout(function(){ btn.textContent = old; btn.classList.remove("done"); }, 2000);
            }
            showToast("Copied — paste it where your agent lives.");
          }
          if(navigator.clipboard && navigator.clipboard.writeText){
            navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
          } else { fallback(); }
          function fallback(){
            var ta = document.createElement("textarea");
            ta.value = text;
            ta.setAttribute("readonly","");
            ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            var ok = false;
            try { ok = document.execCommand("copy"); } catch(e){ ok = false; }
            document.body.removeChild(ta);
            if(ok){ done(); } else { showToast("Copy didn't work here — long-press the text to copy it manually."); }
          }
        }
        $$("[data-copy]").forEach(function(btn){
          btn.addEventListener("click", function(){ copyText(btn.getAttribute("data-copy"), btn); });
        });

        /* ---------- Host tabs ---------- */
        $$(".host-tab").forEach(function(tab){
          tab.addEventListener("click", function(){
            $$(".host-tab").forEach(function(t){ t.setAttribute("aria-selected","false"); });
            tab.setAttribute("aria-selected","true");
            var key = tab.getAttribute("data-host");
            $$(".host-panel").forEach(function(p){ p.hidden = p.getAttribute("data-panel") !== key; });
          });
        });

      })();
