/* joining.de – Kontaktformular und kleine Helfer. Keine Abhängigkeiten. */
(function () {
  "use strict";

  // ---------------------------------------------------------------------
  // KONFIGURATION – hier anpassen (siehe README.md)
  // ---------------------------------------------------------------------
  var CONFIG = {
    // Kontaktadresse, in zwei Teilen, damit einfache Spam-Bots sie nicht
    // direkt aus dem Quelltext lesen. Beispiel: user "verkauf", host "joining.de".
    // Tipp: eine Weiterleitung wie verkauf@joining.de hält die private Adresse aus dem Netz.
    emailUser: "verkauf",
    emailHost: "joining.de",

    // Optional: Endpunkt eines Formular-Dienstes (z. B. Formspree:
    // "https://formspree.io/f/abcdwxyz"). Leer lassen = Formular öffnet
    // stattdessen das E-Mail-Programm mit vorausgefüllter Nachricht.
    formEndpoint: "https://formspree.io/f/maejpqdy"
  };
  // ---------------------------------------------------------------------

  var lang = (document.documentElement.lang || "de").slice(0, 2);
  var T = {
    de: {
      subject: "Angebot für joining.de",
      sending: "Wird gesendet …",
      ok: "Danke! Ihr Angebot ist angekommen. Sie hören in der Regel innerhalb von 48 Stunden von mir.",
      okMail: "Ihr E-Mail-Programm wurde geöffnet. Bitte senden Sie die vorbereitete Nachricht dort ab.",
      err: "Das hat leider nicht geklappt. Bitte schreiben Sie direkt an ",
      invalid: "Bitte füllen Sie die markierten Pflichtfelder aus.",
      name: "Name", email: "E-Mail", company: "Firma", offer: "Angebot (EUR)", message: "Nachricht"
    },
    en: {
      subject: "Offer for joining.de",
      sending: "Sending …",
      ok: "Thank you! Your offer has been received. You will usually hear back within 48 hours.",
      okMail: "Your email app has been opened. Please send the prepared message from there.",
      err: "Sorry, that did not work. Please write directly to ",
      invalid: "Please fill in the required fields.",
      name: "Name", email: "Email", company: "Company", offer: "Offer (EUR)", message: "Message"
    }
  }[lang] || null;
  if (!T) T = { subject: "Offer for joining.de" };

  var email = CONFIG.emailUser + "@" + CONFIG.emailHost;

  // E-Mail-Links befüllen
  document.querySelectorAll("[data-email]").forEach(function (el) {
    el.textContent = email;
    if (el.tagName === "A") {
      el.href = "mailto:" + email + "?subject=" + encodeURIComponent(T.subject);
    }
  });

  // Jahr im Footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Formular
  var form = document.getElementById("offer-form");
  if (!form) return;
  var status = form.querySelector(".form-status");
  var button = form.querySelector("button[type=submit]");

  function setStatus(text, cls) {
    status.textContent = text;
    status.className = "form-status" + (cls ? " " + cls : "");
  }

  function value(name) {
    var f = form.elements[name];
    return f ? String(f.value || "").trim() : "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (value("website")) return; // Honeypot: Bots füllen das versteckte Feld

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus(T.invalid, "err");
      return;
    }

    var data = {
      name: value("name"),
      email: value("email"),
      company: value("company"),
      offer: value("offer"),
      message: value("message"),
      language: lang,
      _subject: T.subject + (value("offer") ? " – " + value("offer") + " EUR" : "")
    };

    if (!CONFIG.formEndpoint) {
      var body = [
        T.name + ": " + data.name,
        T.email + ": " + data.email,
        T.company + ": " + (data.company || "–"),
        T.offer + ": " + (data.offer || "–"),
        "",
        data.message
      ].join("\n");
      window.location.href = "mailto:" + email +
        "?subject=" + encodeURIComponent(data._subject) +
        "&body=" + encodeURIComponent(body);
      setStatus(T.okMail, "ok");
      return;
    }

    button.disabled = true;
    setStatus(T.sending);

    fetch(CONFIG.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        setStatus(T.ok, "ok");
      })
      .catch(function () {
        setStatus(T.err + email + ".", "err");
      })
      .finally(function () {
        button.disabled = false;
      });
  });
})();
