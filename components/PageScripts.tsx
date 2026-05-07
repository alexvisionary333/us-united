import Script from "next/script";

const joinFormScript = `
$('.join-form').submit((e)=>{
  e.preventDefault();
  function convertFormToJSON(form) {
    var array = $(form).serializeArray();
    var json = {};
    $.each(array, function () {
      json[this.name] = this.value || "";
    });
    return json;
  }
  const form = $(e.target)
  const data = convertFormToJSON(form)
  $.ajax({
    url: 'https://us-central1-us-united.cloudfunctions.net/newsletter',
    method: "POST",
    data: JSON.stringify({
      email: data['EMAIL'],
      name: data['NAME'],
      zip: data['ZIP_CODE']
    }),
    headers: {
      accept: 'text/html',
      'content-type': 'application/json'
    },
    success: function () {
      $('.success-trigger').click();
    },
    error: function (err) {
      console.error(err)
    },
  });
});
`;

const klaviyoScript = `
document.addEventListener("DOMContentLoaded", function () {
  function formatPhoneNumber(number) {
    let cleaned = ("" + number).replace(/\\D/g, "");
    let match = cleaned.match(/^1?(\\d{10})$/);
    if (match) { return "+1" + match[1]; }
    return null;
  }
  const klaviyoForms = document.querySelectorAll(".concert-form");
  klaviyoForms.forEach((form) => {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const formData = new FormData(form);
      const attributes = {};
      const standardAttributes = ["email","phone_number","external_id","anonymous_id","_kx","first_name","last_name","organization","title","image"];
      const nestedObjects = { location: ["address1","address2","city","country","region","timezone","ip"] };
      for (let [key, value] of formData.entries()) {
        if (standardAttributes.includes(key)) {
          attributes[key] = value;
        } else {
          let addedToNested = false;
          for (const [objectName, fields] of Object.entries(nestedObjects)) {
            if (fields.includes(key)) {
              if (!attributes[objectName]) attributes[objectName] = {};
              attributes[objectName][key] = value;
              addedToNested = true;
              break;
            }
          }
          if (!addedToNested) {
            if (!attributes.properties) attributes.properties = {};
            attributes.properties[key] = value;
          }
        }
      }
      if (attributes.phone_number) {
        attributes.phone_number = formatPhoneNumber(attributes.phone_number);
        if (!attributes.phone_number) {
          console.error("Error: Invalid phone number format.");
          let customErrorElement = form.querySelector(".custom-error");
          if (customErrorElement) {
            customErrorElement.textContent = "Invalid phone number format. Please use a format like 123-456-7890 or 1234567890.";
            customErrorElement.style.display = "block";
          }
          return;
        }
      }
      const klaviyoListId = form.getAttribute("data-klaviyo-list-id");
      const options = {
        method: "POST",
        headers: { revision: "2023-08-15", "content-type": "application/json" },
        body: JSON.stringify({
          data: {
            type: "subscription",
            attributes: {
              custom_source: form.getAttribute("data-name"),
              profile: { data: { type: "profile", attributes: attributes } },
            },
            relationships: { list: { data: { type: "list", id: klaviyoListId } } },
          },
        }),
      };
      console.log(klaviyoListId);
      fetch("https://a.klaviyo.com/client/subscriptions/?company_id=XDL6Gc", options)
        .then((response) => {
          if (!response.ok) {
            return response.json().then((err) => Promise.reject(err));
          } else {
            let customSuccessElement = form.querySelector(".custom-success");
            if (customSuccessElement) customSuccessElement.style.display = "block";
          }
        })
        .catch((err) => {
          console.error("Error sending data to Klaviyo:", err);
          let customErrorElement = form.querySelector(".custom-error");
          if (customErrorElement) customErrorElement.style.display = "block";
        });
    });
  });
});
`;

const bgVideoEnableScript = `
$(document).ready(() => {
  setTimeout(() => {
    $('.background-video').css('z-index', '0');
    $('.background-video').css('display', 'flex')
  }, 5000);
});
`;

const lottieResizeScript = `
var Webflow = Webflow || [];
Webflow.push(function() {
  window.addEventListener('resize', function() {
    window.Webflow.require("lottie").lottie.resize();
  });
});
`;

const bfcacheReloadScript = `
window.addEventListener('pageshow', function(e) {
  if (e.persisted) {
    window.location.reload();
  }
});
`;

const universalPageStyle = `
  .w-webflow-badge {
    display: none !important;
  }
  .logo-entrance .button-cta {
    width: fit-content;
  }
`;

export default function PageScripts() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: universalPageStyle }} />
      <Script
        id="bfcache-reload"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: bfcacheReloadScript }}
      />
      <Script
        id="join-form-handler"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: joinFormScript }}
      />
      <Script
        id="klaviyo-handler"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: klaviyoScript }}
      />
      <Script
        id="bg-video-enable"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: bgVideoEnableScript }}
      />
      <Script
        id="lottie-resize"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: lottieResizeScript }}
      />
    </>
  );
}
