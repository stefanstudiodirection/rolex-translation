const fetchPromise = fetch(translationFile)
    .then(response => response.json())
    .then(data => translationData = data)
    .catch(error => console.log('Error fetching translation data:', error));


const menuButton = document.querySelector('.header__menu-button.w-nav-button');
if (menuButton) {
    const menuObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const classes = mutation.target.classList;
                if (classes.contains('w--open')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = 'auto';
                }
            }
        }
    });
    menuObserver.observe(menuButton, {attributes: true});
}

let isSubmitting = false;

function submitForm(event) {
   if (isSubmitting) {
       return;
   }

   event.preventDefault();
   isSubmitting = true;

   const form = event.target;

   // Get language from URL
   const url = window.location.href;
   const urlParts = url.split('/');
   let lang = "rs-en";
   for (const part of urlParts) {
     if (part.length === 5 && part.includes('-')) {
       lang = part;
       break;
     }
   }

   // Get form values
   const emailTo = document.getElementById("Email-2").value;
   const titleValue = document.getElementById("Title").value;
   let title = titleValue;

   if (lang === 'rs-sr' || lang === 'me-me') {
     title = (titleValue === 'Sir') ? 'Poštovani' : 'Poštovana';
   }
   if (lang === 'eu-hu') {
     title = (titleValue === 'Sir') ? 'Uram' : 'Hölgyem';
   }

   const firstName = document.getElementById("First-name").value;
   const lastName = document.getElementById("Last-name").value;
   const countryCode = document.getElementById("country__code").value;
   const phoneNumber = document.getElementById("Phone-number").value;
   const country = document.getElementById("country").value;
   const message = document.getElementById("Message").value;

   const boutique = document.getElementById("Choose-the-boutique");
   const boutiqueText = boutique.selectedOptions[0].text;


   const jsonData = {
     lang,
     emailTo,
     title,
     firstName,
     lastName,
     countryCode,
     phoneNumber,
     country,
     message,
   };

   // Pošalji na tvoj backend
   fetch("https://www.petitegeneve.com/send-mail/general-inquiry", {
     method: "POST",
     headers: {
       "Content-Type": "application/json",
     },
     body: JSON.stringify(jsonData),
   })
   .then(response => {
       if (response.ok) {
         // Ukloni event listener
         form.removeEventListener('submit', submitForm);

         //GTM generate lead
         dataLayer.push({
            event: 'gtm_generate_lead',
            user_email: emailTo,
            user_phone: phoneNumber,
            user_phone_prefix: countryCode,
            selected_country: country,
            selected_boutique: boutiqueText,
            product_brand: '',
            product_collection: '',
            product_id: ''
        });
         
         // Pokreni Webflow success ponašanje direktno
         const successDiv = form.querySelector('.w-form-done');
         const formDiv = form.querySelector('.w-form');
         
         if (successDiv && formDiv) {
           formDiv.style.display = 'none';
           successDiv.style.display = 'block';
         }
         
         // Reset flag
         isSubmitting = false;
         
       } else {
           isSubmitting = false;
           alert("Form submission failed. Please try again later.");
       }
   })
   .catch(error => {
       isSubmitting = false;
       console.error("Error:", error);
       alert("Form submission failed. Please try again later.");
   });
}

let isSubmittingRolex = false;

	function submitFormRolexContact(event) {
		if (isSubmittingRolex) return;

		event.preventDefault();
		isSubmittingRolex = true;

		const form = event.target;

		// Get language from URL
		const url = window.location.href;
		const urlParts = url.split("/");
		let lang = "rs-sr"; // default
		for (const part of urlParts) {
			if (part.length === 5 && part.includes("-")) {
				lang = part;
				break;
			}
		}

		// Get form values
		const emailTo = document.getElementById("Email").value;
		const titleValue = document.getElementById("Title").value;
		let title = titleValue;

		if (lang === "rs-sr" || lang === "me-me") {
			title = titleValue === "Sir" ? "Poštovani" : "Poštovana";
		} else if (lang === "eu-hu") {
			title = titleValue === "Sir" ? "Uram" : "Hölgyem";
		}

		const firstName = document.getElementById("First-name").value;
		const lastName = document.getElementById("Last-name").value;
		const countryCode = document.getElementById("country__code").value;
		const phoneNumber = document.getElementById("Phone-number").value;
		const country = document.getElementById("country").value;
		const message = document.getElementById("Message").value;

        const boutique = document.getElementById("Choose-the-boutique");
        const boutiqueValue = boutique.selectedOptions[0].value;
        let boutiqueTextInput = "";
        if (boutiqueValue === "budapest@petitegeneve.com") {
            boutiqueTextInput = "Rolex boutique Budapest";
        } else if (boutiqueValue === "belgrade@petitegeneve.com") {
            boutiqueTextInput = "Rolex boutique Belgrade";
        } else if (boutiqueValue === "portomontenegro@petitegeneve.com") {
            boutiqueTextInput = "Rolex boutique Porto Montenegro";
        }

		const jsonData = {
			lang,
			emailTo,
			title,
			firstName,
			lastName,
			countryCode,
			phoneNumber,
			country,
			message,
		};

		// Pošalji na /rolex-contact endpoint
		fetch("https://www.petitegeneve.com/send-mail/rolex-contact", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(jsonData),
		})
			.then((response) => {
				if (response.ok) {
					// Ukloni event listener
					form.removeEventListener("submit", submitFormRolexContact);

                    //GTM generate lead
                    dataLayer.push({
                        event: 'gtm_generate_lead',
                        user_email: emailTo,
                        user_phone: phoneNumber,
                        user_phone_prefix: countryCode,
                        selected_country: country,
                        selected_boutique: boutiqueTextInput,
                        product_brand: 'Rolex',
                        product_collection: '',
                        product_id: ''
                    });

					// Pokreni Webflow success ponašanje direktno
					const successDiv = form.querySelector(".w-form-done");
					const formDiv = form.querySelector(".w-form");

					if (successDiv && formDiv) {
						formDiv.style.display = "none";
						successDiv.style.display = "block";
					}
				} else {
					alert("Form submission failed. Please try again later.");
				}

				isSubmittingRolex = false;
			})
			.catch((error) => {
				console.error("Error:", error);
				alert("Form submission failed. Please try again later.");
				isSubmittingRolex = false;
			});
	}

function submitFormRolexProducts() {
    event.preventDefault(); // Prevent the default form submission

    // Get language from the URL
    const url = window.location.href;
    const urlParts = url.split('/');
    let lang = "rs-en"; // Default language if not found

    for (const part of urlParts) {
        if (part.length === 5 && part.includes('-')) {
            lang = part;
            break;
        }
    }

    // Get email from the input field
    const emailTo = document.getElementById("Email").value;

    const titleValue = document.getElementById("Title").value;
    let title = titleValue;

    if (lang == 'rs-sr' || lang == 'me-me') {
        if (titleValue == 'Sir') {
            title = 'Poštovani';
        } else {
            title = 'Poštovana';
        }
    }

    if (lang == 'eu-hu') {
        if (titleValue == 'Sir') {
            title = 'Uram';
        } else {
            title = 'Hölgyem';
        }
    }

    // Get other form values
    const firstName = document.getElementById("First-name").value;
    const lastName = document.getElementById("Last-name").value;
    const countryCode = document.getElementById("country__code").value;
    const phoneNumber = document.getElementById("Phone-number").value;
    const country = document.getElementById("country").value;
    const message = document.getElementById("Message").value;

    const productCollection = document.getElementById("collection").value;
    const boutique = document.getElementById("Choose-the-boutique");
    const boutiqueValue = boutique.selectedOptions[0].value;
    let boutiqueTextInput = "";
    if (boutiqueValue === "budapest@petitegeneve.com") {
        boutiqueTextInput = "Rolex boutique Budapest";
    } else if (boutiqueValue === "belgrade@petitegeneve.com") {
        boutiqueTextInput = "Rolex boutique Belgrade";
    } else if (boutiqueValue === "portomontenegro@petitegeneve.com") {
        boutiqueTextInput = "Rolex boutique Porto Montenegro";
    }

    // Get the current link
    const currentLink = window.location.href;

    const ref = document.getElementById('rmc').textContent;

    // Create JSON object
    const formData = {
        lang,
        emailTo,
        title,
        firstName,
        lastName,
        countryCode,
        phoneNumber,
        country,
        message,
        currentLink,
        ref,
    };

    // Make a POST request
    fetch("https://www.petitegeneve.com/send-mail/rolex-products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    })
        .then(response => {
            if (response.ok) {
                _satellite.track("contactForm");
                
                //GTM generate lead
                dataLayer.push({
                    event: 'gtm_generate_lead',
                    user_email: emailTo,
                    user_phone: phoneNumber,
                    user_phone_prefix: countryCode,
                    selected_country: country,
                    selected_boutique: boutiqueTextInput,
                    product_brand: 'Rolex',
                    product_collection: productCollection,
                    product_id: ref
                });

            } else {
                _satellite.track("contactForm");
                // alert("Form submission failed. Please try again later.");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            _satellite.track("contactForm");
            alert("Form submission failed. Please try again later.");
        });
}

function submitFormJewelryProducts() {
    event.preventDefault(); // Prevent the default form submission

    // Get language from the URL
    const url = window.location.href;
    const urlParts = url.split('/');
    let lang = "rs-en"; // Default language if not found

    for (const part of urlParts) {
        if (part.length === 5 && part.includes('-')) {
            lang = part;
            break;
        }
    }

    // Get email from the input field
    const emailTo = document.getElementById("Email-2").value;

    const titleValue = document.getElementById("Title").value;
    let title = titleValue;

    if (lang == 'rs-sr' || lang == 'me-me') {
        if (titleValue == 'Sir') {
            title = 'Poštovani';
        } else {
            title = 'Poštovana';
        }
    }

    if (lang == 'eu-hu') {
        if (titleValue == 'Sir') {
            title = 'Uram';
        } else {
            title = 'Hölgyem';
        }
    }

    // Get other form values
    const firstName = document.getElementById("First-name").value;
    const lastName = document.getElementById("Last-name").value;
    const countryCode = document.getElementById("country__code").value;
    const phoneNumber = document.getElementById("Phone-number").value;
    const country = document.getElementById("country").value;
    const message = document.getElementById("Message").value;
    
    const brand = document.getElementById("brand").value;
    const ref = document.getElementById("input-field-ref").value;
    const productCollection = document.getElementById("product-collection").value;


    // Get the current link
    const currentLink = window.location.href;

    // const ref = document.getElementsByClassName('tudor-single__heading mbm')[0].textContent;

    // Create JSON object
    const formData = {
        lang,
        emailTo,
        title,
        firstName,
        lastName,
        countryCode,
        phoneNumber,
        country,
        message,
        currentLink,
        // ref,
    };
    // console.log('body');
    // console.log(formData);

    // Make a POST request
    fetch("https://www.petitegeneve.com/send-mail/jewelry-products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    })
        .then(response => {
            if (response.ok) {
                //GTM generate lead
                dataLayer.push({
                    event: 'gtm_generate_lead',
                    user_email: emailTo,
                    user_phone: phoneNumber,
                    user_phone_prefix: countryCode,
                    selected_country: country,
                    selected_boutique: 'Multibrand boutique Belgrade',
                    product_brand: brand,
                    product_collection: productCollection,
                    product_id: ref
                });
            } else {
                // alert("Form submission failed. Please try again later.");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Form submission failed. Please try again later.");
        });
}

function submitFormTudorProducts() {
    event.preventDefault(); // Prevent the default form submission

    // Get language from the URL
    const url = window.location.href;
    const urlParts = url.split('/');
    let lang = "rs-en"; // Default language if not found

    for (const part of urlParts) {
        if (part.length === 5 && part.includes('-')) {
            lang = part;
            break;
        }
    }

    // Get email from the input field
    const emailTo = document.getElementById("Email-2").value;

    const titleValue = document.getElementById("Title").value;
    let title = titleValue;

    if (lang == 'rs-sr' || lang == 'me-me') {
        if (titleValue == 'Sir') {
            title = 'Poštovani';
        } else {
            title = 'Poštovana';
        }
    }

    if (lang == 'eu-hu') {
        if (titleValue == 'Sir') {
            title = 'Uram';
        } else {
            title = 'Hölgyem';
        }
    }

    // Get other form values
    const firstName = document.getElementById("First-name").value;
    const lastName = document.getElementById("Last-name").value;
    const countryCode = document.getElementById("country__code").value;
    const phoneNumber = document.getElementById("Phone-number").value;
    const country = document.getElementById("country").value;
    const message = document.getElementById("Message").value;

    const boutique = document.getElementById("Choose-the-boutique");
    const boutiqueText = boutique.selectedOptions[0].text;
    const productCollection = document.getElementById("collection").value;

    // Get the current link
    const currentLink = window.location.href;

    const ref = document.getElementsByClassName('tudor-single__heading mbm')[0].textContent;

    // Create JSON object
    const formData = {
        lang,
        emailTo,
        title,
        firstName,
        lastName,
        countryCode,
        phoneNumber,
        country,
        message,
        currentLink,
        ref,
    };

    console.log('body');
    console.log(formData);

    // Make a POST request
    fetch("https://www.petitegeneve.com/send-mail/tudor-products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    })
        .then(response => {
            if (response.ok) {
                //GTM generate lead
                dataLayer.push({
                    event: 'gtm_generate_lead',
                    user_email: emailTo,
                    user_phone: phoneNumber,
                    user_phone_prefix: countryCode,
                    selected_country: country,
                    selected_boutique: boutiqueText,
                    product_brand: 'Tudor',
                    product_collection: productCollection,
                    product_id: ref
                });
            } else {
              //  alert("Form submission failed. Please try again later.");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Form submission failed. Please try again later.");
        });
}

function submitFormCartierProducts() {
    event.preventDefault(); // Prevent the default form submission

    // Get language from the URL
    const url = window.location.href;
    const urlParts = url.split('/');
    let lang = "rs-en"; // Default language if not found

    for (const part of urlParts) {
        if (part.length === 5 && part.includes('-')) {
            lang = part;
            break;
        }
    }

    // Get email from the input field
    const emailTo = document.getElementById("Email-2").value;

    const titleValue = document.getElementById("Title").value;
    let title = titleValue;

    if (lang == 'rs-sr' || lang == 'me-me') {
        if (titleValue == 'Sir') {
            title = 'Poštovani';
        } else {
            title = 'Poštovana';
        }
    }

    if (lang == 'eu-hu') {
        if (titleValue == 'Sir') {
            title = 'Uram';
        } else {
            title = 'Hölgyem';
        }
    }

    // Get other form values
    const firstName = document.getElementById("First-name").value;
    const lastName = document.getElementById("Last-name").value;
    const countryCode = document.getElementById("country__code").value;
    const phoneNumber = document.getElementById("Phone-number").value;
    const country = document.getElementById("country").value;
    const message = document.getElementById("Message").value;

    const boutique = document.getElementById("Choose-the-boutique");
    const boutiqueText = boutique.selectedOptions[0].text;
    const productCollection = document.getElementById("product_collection").value;
    const ref = document.getElementById("product_id").value;

    // Get the current link
    const currentLink = window.location.href;


    // Create JSON object
    const formData = {
        lang,
        emailTo,
        title,
        firstName,
        lastName,
        countryCode,
        phoneNumber,
        country,
        message,
        currentLink,
        ref,
    };

    console.log('body');
    console.log(formData);

    // Make a POST request
    fetch("https://www.petitegeneve.com/send-mail/tudor-products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    })
        .then(response => {
            if (response.ok) {
                //GTM generate lead
                dataLayer.push({
                    event: 'gtm_generate_lead',
                    user_email: emailTo,
                    user_phone: phoneNumber,
                    user_phone_prefix: countryCode,
                    selected_country: country,
                    selected_boutique: boutiqueText,
                    product_brand: 'Cartier',
                    product_collection: productCollection,
                    product_id: ref
                });
            } else {
              //  alert("Form submission failed. Please try again later.");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Form submission failed. Please try again later.");
        });
}

function submitFormSwissKubik() {
    event.preventDefault(); // Prevent the default form submission

    // Get language from the URL
    const url = window.location.href;
    const urlParts = url.split('/');
    let lang = "rs-en"; // Default language if not found

    for (const part of urlParts) {
        if (part.length === 5 && part.includes('-')) {
            lang = part;
            break;
        }
    }

    // Get email from the input field
    const emailTo = document.getElementById("Email-2").value;

    const titleValue = document.getElementById("Title").value;
    let title = titleValue;

    if (lang == 'rs-sr' || lang == 'me-me') {
        if (titleValue == 'Sir') {
            title = 'Poštovani';
        } else {
            title = 'Poštovana';
        }
    }

    if (lang == 'eu-hu') {
        if (titleValue == 'Sir') {
            title = 'Uram';
        } else {
            title = 'Hölgyem';
        }
    }

    // Get other form values
    const firstName = document.getElementById("First-name").value;
    const lastName = document.getElementById("Last-name").value;
    const countryCode = document.getElementById("country__code").value;
    const phoneNumber = document.getElementById("Phone-number").value;
    const country = document.getElementById("country").value;
    const message = document.getElementById("Message").value;

    const productCollection = document.getElementById("collection").value;

    // Get the current link
    const currentLink = window.location.href;

    const ref = document.getElementsByClassName('s-single__name mbm')[0].textContent;

    // Create JSON object
    const formData = {
        lang,
        emailTo,
        title,
        firstName,
        lastName,
        countryCode,
        phoneNumber,
        country,
        message,
        currentLink,
        ref,
    };

    console.log('body');
    console.log(formData);

    // Make a POST request
    fetch("https://www.petitegeneve.com/send-mail/swiss-kubik", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    })
        .then(response => {
            if (response.ok) {
                //GTM generate lead
                dataLayer.push({
                    event: 'gtm_generate_lead',
                    user_email: emailTo,
                    user_phone: phoneNumber,
                    user_phone_prefix: countryCode,
                    selected_country: country,
                    selected_boutique: 'Multibrand boutique Belgrade',
                    product_brand: 'Swiss Kubik',
                    product_collection: productCollection,
                    product_id: ref
                });
            } else {
              //  alert("Form submission failed. Please try again later.");
            }
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Form submission failed. Please try again later.");
        });
}


const urlPath = window.location.pathname;
const langRegion = urlPath.split('/')[1];
const [reg, lang] = langRegion.split('-');
i18next.init({
    lng: lang,
    nsSeparator: false,
    keySeparator: false,
    resources: {
        en: {},
        hu: {},
        sr: {},
        me: {}
    }
});


async function translateQuery(query, sourceLanguage, targetLanguage) {
    try {
        const translationResponse = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=${sourceLanguage}|${targetLanguage}`
        );
        const translationData = await translationResponse.json();
        let translatedText = translationData.responseData.translatedText;

        // Replace specific words in the translated text
        translatedText = translatedText.replace(/\bclocks\b/gi, 'watches');
        translatedText = translatedText.replace(/\bhour\b/gi, 'watch');
        translatedText = translatedText.replace(/\on hands.\b/gi, 'Jewlerry');

        return translatedText;
    } catch (error) {
        console.error('Error translating query:', error);
        return query; // Return the original query in case of an error
    }
}

// Function to handle form submission (including Enter key)
async function handleFormSubmission(event) {
    event.preventDefault(); // Prevent the default form submission

    console.log('Handling form submission...'); // Debugging

    const searchForm = event.target; // Get the form that triggered the submission
    console.log('target form: ');
    console.log(event.target);
    const searchInput = searchForm.querySelector('input[type="search"]');
    console.log('Search input:', searchInput.value); // Debugging
    const userQuery = searchInput.value.trim();
    console.log('User query:', userQuery); // Debugging

    // const userLanguage = localStorage.getItem('lang');
    const userLanguage = getLangFromURL();
    // const regValue = getRegFromURL();
    console.log('User language:', userLanguage); // Debugging

    // Translate the user query to English
    const translatedQuery = await translateQuery(userQuery, userLanguage, 'en');
    console.log('Translated Query:', translatedQuery); // Debugging

    // Replace the text in the input field
    searchInput.value = translatedQuery;

    // Submit the form with the translated query
    searchForm.submit();
}


function generateI18nTags() {
    return new Promise(resolve => {
        const elements = document.querySelectorAll(':not(script)');
        elements.forEach(element => {
            const childNodes = Array.from(element.childNodes);
            const hasTextNodes = childNodes.some(node => {
                return node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '';
            });
            const hasElementNodes = childNodes.some(node => {
                return node.nodeType === Node.ELEMENT_NODE && node.tagName.toLowerCase() !== 'br';
            });
            const hasLinks = childNodes.some(node => {
                return node.nodeType === Node.ELEMENT_NODE && node.tagName.toLowerCase() === 'a';
            });

            if (element.tagName === 'META') {
                const translationKey = element.getAttribute('content');
                element.setAttribute('data-i18n', translationKey);
            } else if (hasTextNodes && hasElementNodes && hasLinks && element.getAttribute('data-i18n') === null) {
                // Create a new string to store the copy of the original innerHTML
                let copyOfInnerHTML = "" + element.innerHTML;

                copyOfInnerHTML = copyOfInnerHTML.replace(/<!--\/?\$-->/g, '');

                // Log the original innerHTML to console for debugging
                console.log("Original innerHTML:", copyOfInnerHTML);

                // Use regular expression to replace entire <a ...>...</a> tags with <a*>
                const modifiedCopy = copyOfInnerHTML.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, "{{LINK}}");

                // Log the modified innerHTML to console for debugging
                console.log("Modified innerHTML:", modifiedCopy);

                // Use modified content for the translationKey
                const translationKey = modifiedCopy.trim();

                // Log the translationKey to console for debugging
                console.log("Translation Key:", translationKey);

                // Set 'data-i18n' attribute to translationKey
                element.setAttribute('data-i18n', translationKey);

            } else if (hasTextNodes && hasElementNodes && element.getAttribute('data-i18n') === null) {
                // Paragraph with bold/italic words: remember its whole text, so a
                // translation of the whole paragraph can replace it (translateContent).
                const wholeKey = wholeParagraphKey(element);
                if (wholeKey) {
                    element.setAttribute('data-i18n-whole', wholeKey);
                }
                const shouldExclude = isExcludedElement(element);
                if (!shouldExclude) {
                    const childNodes = Array.from(element.childNodes);
                    childNodes.forEach(node => {
                        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '') {
                            const translationKey = node.textContent.trim();
                            const span = document.createElement('span');
                            span.setAttribute('data-i18n', translationKey);
                            const textNode = document.createTextNode(node.textContent);
                            span.appendChild(textNode);
                            element.insertBefore(span, node);
                            element.removeChild(node);
                        }
                    });
                }
            } else if (hasTextNodes && !hasElementNodes && element.getAttribute('data-i18n') === null) {
                const shouldExclude = isExcludedElement(element);
                if (!shouldExclude) {
                    // const translationKey = element.innerHTML.trim();
                    const translationKey = element.innerHTML.replace(/<!--\/?\$-->/g, '').trim();
                    element.setAttribute('data-i18n', translationKey);
                }
            }
        });
        translateContent();
        resolve();
    });
}

const observer = new MutationObserver(mutationsList => {
    for (const mutation of mutationsList) {
        if (mutation.type === 'childList') {
            const addedNodes = mutation.addedNodes;
            for (const node of addedNodes) {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    generateI18nTags()
                        .then(() => {
                            rewriteRelativeURLs();
                        });
                }
            }
        } else if (mutation.type === 'characterData') {
            const targetNode = mutation.target;
            if (targetNode.nodeType === Node.ELEMENT_NODE) {
                rewriteRelativeURLs()
                generateI18nTags()
                    .then(() => {
                    });
            }
        }
    }
});

// Paragraphs with bold/italic words but no links (e.g. "Open on <strong>Sunday</strong>
// from 11:30") are otherwise translated only word group by word group, in the English
// order. Their whole text, spaces collapsed, is a key of its own: when the JSON has a
// translation for it, that translation (which may carry its own <strong> tags) replaces
// the whole paragraph. Without one, nothing changes.
const WHOLE_PARAGRAPH_INLINE_TAGS = ['strong', 'b', 'em', 'i', 'u', 'span', 'br', 'sup', 'sub', 'small'];

function wholeParagraphKey(element) {
    const tagName = element.tagName.toLowerCase();
    if (['script', 'style', 'html', 'head', 'body', 'title', 'noscript', 'textarea', 'select', 'option', 'button'].includes(tagName)) {
        return null;
    }
    const descendants = Array.from(element.querySelectorAll('*'));
    const onlyInlineFormatting = descendants.every(node => WHOLE_PARAGRAPH_INLINE_TAGS.includes(node.tagName.toLowerCase()));
    if (!onlyInlineFormatting) {
        return null;
    }
    const id = element.getAttribute('id');
    const isPrice = id === 'price_sr' || id === 'price_me' || id === 'price_hu' || element.classList.contains('price-text');
    const isRemainingTime = element.classList.contains('vjs-remaining-time-display');
    const isPaginationText = id === 'page-container';
    const isLanguageText = id === 'region-language';
    const isCmsCount = element.hasAttribute('fs-cmsload-element') && ['visible-count', 'items-count'].includes(element.getAttribute('fs-cmsload-element'));
    const isSortPrice = element.closest('[fs-cmssort-field="price"], .price-text-tudor') !== null;
    if (isPrice || isRemainingTime || isPaginationText || isLanguageText || isCmsCount || isSortPrice) {
        return null;
    }
    const key = element.textContent.replace(/\s+/g, ' ').trim();
    return key || null;
}

function isExcludedElement(element) {
    const tagName = element.tagName.toLowerCase();
    const isPrice = element.getAttribute('id') === 'price_sr' || element.getAttribute('id') === 'price_me' || element.getAttribute('id') === 'price_hu' || element.classList.contains('price-text');
    const isRemainingTime = element.classList.contains('vjs-remaining-time-display');
    const isExcludedTag = ['script', 'html', 'style'].includes(tagName);
    const isComment = element.nodeType === Node.COMMENT_NODE;
    const isFunction = element.nodeType === Node.TEXT_NODE && /^\s*function\s*\(/.test(element.textContent);
    const hasFunction = element.querySelectorAll(':not(script):not(html):not(br)').length > 0;
    const hasComment = element.querySelectorAll(':not(script):not(html):not(br)').length > 0;
    const isPaginationText = element.getAttribute('id') === 'page-container';
    const isLanguageText = element.getAttribute('id') === 'region-language';
    const isCmsCount = element.hasAttribute('fs-cmsload-element') && ['visible-count', 'items-count'].includes(element.getAttribute('fs-cmsload-element'));
    const isSortPrice = element.closest('[fs-cmssort-field="price"], .price-text-tudor') !== null;
    return isExcludedTag || isComment || isFunction || hasFunction || hasComment || isPrice || isPaginationText || isRemainingTime || isLanguageText || isCmsCount || isSortPrice;
}

function rewriteRelativeURLs() {
    return new Promise((resolve) => {
        const urlPath = window.location.pathname;
        let languageRegion = urlPath.split('/')[1];
        
        if (getLangFromURL() && getRegFromURL()) {
            const langValue = getLangFromURL();
            const regValue = getRegFromURL();
            languageRegion = regValue + '-' + langValue;

            const VALID_LOCALES = ['rs-en', 'rs-sr', 'me-en', 'me-me', 'eu-en', 'eu-hu', 'ww-en'];
            const normalizedPath = urlPath.replace(/\/+$/, '') || '/';
            const firstSeg = normalizedPath.split('/')[1] || '';

            // Remember the visitor's locale whenever they are on a real locale page,
            // so a later visit to the bare homepage can restore their choice.
            if (VALID_LOCALES.includes(firstSeg)) {
                try { localStorage.setItem('selectedLocale', firstSeg); } catch (e) {}
            }

            // Homepage ("/"): never auto-redirect a first-time visitor — show the
            // region picker (Google best practice; also lets crawlers reach every
            // locale instead of being funnelled to rs-en). Only a RETURNING visitor
            // with a saved choice is redirected. Bare locale roots (/rs-en, /rs-sr,
            // …) are handled by a real 301 on the proxy, so the old JS redirect for
            // them is no longer needed here.
            if (normalizedPath === '/') {
                let saved = null;
                try { saved = localStorage.getItem('selectedLocale'); } catch (e) {}
                if (saved && VALID_LOCALES.includes(saved)) {
                    window.location.replace('/' + saved + '/home');
                }
            }
        }

        const relativeLinks = document.querySelectorAll('a[href^="/"]');
        relativeLinks.forEach(link => {
            const siblingLinks = link.parentNode.querySelectorAll('a[id^="geo-"]');
            const containsClass = link.classList.contains('geo-popup__acc-list-link');
            const isLanguageRegionChangeLink = Array.from(siblingLinks).some(siblingLink => siblingLink.id.includes('geo-')) || containsClass;
            if (!isLanguageRegionChangeLink) {
                const href = link.getAttribute('href');
                const updatedHref = href.replace('/rs-en/', `/${languageRegion}/`);
                link.setAttribute('href', updatedHref);
            }
        });
        resolve();
    });
}

function waitForElm(selector) {
    return new Promise(resolve => {
        if (document.querySelector(selector)) {
            return resolve(document.querySelector(selector));
        }
        const observer = new MutationObserver(mutations => {
            if (document.querySelector(selector)) {
                resolve(document.querySelector(selector));
                observer.disconnect();
            }
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    });
}

function translateMetaTagContent(translationKey) {
    return new Promise((resolve, reject) => {
        const checkTranslation = () => {
            if (translationData) {
                // const languageTranslations = translationData[localStorage.getItem('lang')];
                const languageTranslations = translationData[getLangFromURL()];
                if (languageTranslations && translationKey in languageTranslations) {
                    resolve(languageTranslations[translationKey]);
                } else {
                    resolve(null);
                }
            } else {
                setTimeout(checkTranslation, 100);
            }
        };

        checkTranslation();
    });
}

function translateContent() {
    // Whole-paragraph translations first (see wholeParagraphKey). The attribute is
    // removed once applied; the paragraph's old word-group elements go with it.
    if (i18next.language !== 'en') {
        document.querySelectorAll('[data-i18n-whole]').forEach(element => {
            const wholeKey = element.getAttribute('data-i18n-whole').trim();
            const wholeTranslation = i18next.t(wholeKey);
            if (!wholeTranslation || wholeTranslation === wholeKey) {
                return;
            }
            element.removeAttribute('data-i18n-whole');
            element.innerHTML = wholeTranslation.replace(/(?:\r\n|\r|\n)/g, '<br>');
        });
    }

    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const translationKey = element.getAttribute('data-i18n').trim();
        const isMetaTag = element.tagName.toLowerCase() === 'meta';

        let translation;
        if (isMetaTag) {
            translation = translateMetaTagContent(translationKey);
        } else {
            if (i18next.language !== 'en') {
                translation = i18next.t(translationKey);
                const currentHTML = element.innerHTML.trim();
                const translatedHTML = translation.replace(/(?:\r\n|\r|\n)/g, '<br>');
                if (currentHTML !== translatedHTML) {
                    element.innerHTML = translatedHTML;
                }
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    updateHreflang();

    // Attempt to find the "wf-form-Contact-form" element by ID
    const contactForm = document.getElementById("wf-form-Contact-form");

    // Check if the "wf-form-Contact-form" element exists
    if (contactForm) {
        // If it exists, attach the onsubmit handler
        contactForm.onsubmit = submitForm;
    } else {
        // If it doesn't exist, you can handle it here (e.g., log a message)
        // console.log("Form element with ID 'wf-form-Contact-form' not found.");
    }

    // Attempt to find the "wf-form-Rolex-Contact-form" element by ID
    const rolexContactForm = document.getElementById("wf-form-Rolex-Contact-form");

    // Check if the "wf-form-Rolex-Contact-form" element exists
    if (rolexContactForm) {
        // If it exists, attach the onsubmit handler
        rolexContactForm.onsubmit = submitFormRolexContact;
    } else {
        // If it doesn't exist, you can handle it here (e.g., log a message)
        // console.log("Form element with ID 'wf-form-Rolex-Contact-form' not found.");
    }

    // Attempt to find the "wf-form-Rolex-Contact-form" element by ID
    const rolexProductsForm = document.getElementById("wf-form-Rolex-product-contact-form");

    // Check if the "wf-form-Rolex-Contact-form" element exists
    if (rolexProductsForm) {
        // If it exists, attach the onsubmit handler
        rolexProductsForm.onsubmit = submitFormRolexProducts;
    } else {
        // If it doesn't exist, you can handle it here (e.g., log a message)
        // console.log("Form element with ID 'wf-form-Rolex-product-contact-form' not found.");
    }

    // Attempt to find the "wf-form-Rolex-Contact-form" element by ID
    const jewelryProductsForm = document.getElementById("wf-form-Jewellery-contact-form");

    // Check if the "wf-form-Rolex-Contact-form" element exists
    if (jewelryProductsForm) {
        // If it exists, attach the onsubmit handler
        jewelryProductsForm.onsubmit = submitFormJewelryProducts;
    } else {
        // If it doesn't exist, you can handle it here (e.g., log a message)
        // console.log("Form element with ID 'wf-form-Jewellery-contact-form' not found.");
    }

    // Attempt to find the "wf-form-Rolex-Contact-form" element by ID
    const tudorProductsForm = document.getElementById("wf-form-Tudor-product-contact-form");

    // Check if the "wf-form-Rolex-Contact-form" element exists
    if (tudorProductsForm) {
        // If it exists, attach the onsubmit handler
        tudorProductsForm.onsubmit = submitFormTudorProducts;
    } else {
        // If it doesn't exist, you can handle it here (e.g., log a message)
        // console.log("Form element with ID 'wf-form-Tudor-product-contact-form' not found.");
    }

    const cartierProductsForm = document.getElementById("wf-form-Cartier-form");

    if (cartierProductsForm) {
        cartierProductsForm.onsubmit = submitFormCartierProducts;
    };

    // Attempt to find the "wf-form-Rolex-Contact-form" element by ID
    const swissKubikProductsForm = document.getElementById("wf-form-Swiss-Kubik-contact-form");

    // Check if the "wf-form-Rolex-Contact-form" element exists
    if (swissKubikProductsForm) {
        // If it exists, attach the onsubmit handler
        swissKubikProductsForm.onsubmit = submitFormSwissKubik;
    } else {
        // If it doesn't exist, you can handle it here (e.g., log a message)
        // console.log("Form element with ID 'wf-form-Swiss-Kubik-contact-form' not found.");
    }


    setInterval(function () {
        document.querySelectorAll("[data-limit]").forEach(function (e) {
            var t = parseInt(e.getAttribute("data-limit")), n = e.children;
            n.length > t && Array.from(n).slice(t).forEach(function (e) {
                e.remove()
            })
        })
    }, 500);

    const nextBtns = document.querySelectorAll('.w-pagination-next');

    nextBtns.forEach(nextBtn => {
        nextBtn.addEventListener('click', () => {
            setTimeout(() => {
                rewriteRelativeURLs();
                generateI18nTags().then(() => {
                    translateContent();
                });
            }, 1);
        });
    });

    //whait combine and nest on our stories page
    const targetElement = document.querySelector('[data-w-tab="All"]');

    if (targetElement) {
        const observer = new MutationObserver((mutations) => {
            // Proveri da li su se desile relevantne promene
            const hasRelevantChanges = mutations.some(mutation => 
                mutation.type === 'childList' && 
                (mutation.addedNodes.length > 0 || mutation.removedNodes.length > 0)
            );

            if (hasRelevantChanges) {
				// console.log("Desila se promena u okviru storija");
				setTimeout(() => {
					// console.log("Prevodim opet");
					rewriteRelativeURLs();
					generateI18nTags().then(() => {
						translateContent();
					});

					// Pozovi funkciju za konverziju datuma SAMO AKO POSTOJI
					if (typeof convertDatesToSerbianFormat === "function") {
						convertDatesToSerbianFormat();
					}
				}, 1000);
			}
        });

        // Pokreni observer
        observer.observe(targetElement, {
            childList: true,     // prati dodavanje/uklanjanje child elemenata
            subtree: true        // prati i promene u podstablu (elementi dublje u hijerarhiji)
        });
    }


    // Find all forms by their action attribute
    const searchForms = document.querySelectorAll('form[action="/search"]');
    // Loop through each form and add event listeners
    searchForms.forEach((searchForm) => {
        // Event listener for form submission for each search form
        searchForm.addEventListener('submit', function (event) {
            handleFormSubmission(event, searchForm);
        });

        // Event listener for keypress event (Enter key) for each search form
        searchForm.addEventListener('keypress', function (event) {
            if (event.key === 'Enter') {
                event.preventDefault(); // Prevent the default behavior of Enter key
                const submitEvent = new Event('submit', {bubbles: true});
                searchForm.dispatchEvent(submitEvent); // Dispatch the submit event on the form
            }
        });
    });

    waitForElm('.CookieDeclaration').then((elm) => {
        document.getElementsByClassName('CookieDeclaration')[0].style.display = 'none';
    });

    Promise.all([rewriteRelativeURLs(), generateI18nTags(), fetchPromise])
        .then(() => {
            i18next.addResourceBundle('en', 'translation', translationData.en, true, true);
            i18next.addResourceBundle('hu', 'translation', translationData.hu, true, true);
            i18next.addResourceBundle('sr', 'translation', translationData.sr, true, true);
            i18next.addResourceBundle('me', 'translation', translationData.me, true, true);

            translateContent();
            handleLanguage();
            const targetNode = document.getElementById('products-container');
        })
        .then(() => {
            return fetchAndModifyProducts();
        })
        .then(() => {
            const url = window.location.href;
            const baseUrl = url.split('?')[0];
            if (baseUrl.endsWith("/rolex/watches")) {
                initFilters();
            } else if (baseUrl.match(/\/rolex\/watches\/[^\/?]+(\?.*)?$/)) {
                initFilters();
            } else {
                return Promise.resolve();
            }
        })
        .catch(error => {
            console.error('Error loading translations:', error);
        });

});

function getLangFromURL() {
    const parts = window.location.pathname.split('/');
    if (parts.length >= 2 && parts[1].includes('-')) {
        return parts[1].split('-')[1]; // e.g., 'en'
    }
    return 'en'; // fallback
}

function getRegFromURL() {
    const parts = window.location.pathname.split('/');
    if (parts.length >= 2 && parts[1].includes('-')) {
        return parts[1].split('-')[0]; // e.g., 'rs'
    }
    return 'rs'; // fallback
}


setTimeout(() => {
    var rdp = new RolexRetailerClock();
    var rdpConfig = {
        dealerAPIKey: 'e2189e9a1f4814911bceb20bbac82bdc',
        lang: 'en_GB',
        colour: 'gold'
    }
    var currentUrl = window.location.href;
    if (currentUrl.includes("rs-sr") || currentUrl.includes("me-me")) {
        rdpConfig.lang = 'sr';
    } else if (currentUrl.includes("eu-hu")) {
        rdpConfig.lang = 'hu';
    }
    try {
        rdp.getRetailerClock(rdpConfig);
    } catch (err) {
    }
}, 10);


$('.search__close').on('click', function () {
    $('.search-icon').click();
});
$('.header__dropdown-close').on('click', function () {
    $(".w-dropdown").trigger("w-close")
});
$('.nav__dropdown-close-area').on('click', function () {
    $('.nav__dropdown-close').click();
});

function changeLanguage(language) {
    i18next.changeLanguage(language, (err, t) => {
        if (err) {
            console.error('Error changing language:', err);
            return;
        }
        translateContent();
    });
}

function handleLanguage() {
    const langValue = getLangFromURL();
    const regValue = getRegFromURL();
    document.documentElement.lang = langValue;

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
        canonicalLink.href = canonicalLink.href.replace('/rs-en/', `/${regValue}-${langValue}/`);
    }

    // Helper funkcije
    const el = (id) => document.getElementById(id);
    const hide = (id) => { const e = el(id); if (e) e.style.display = 'none'; };
    const show = (id, display = 'block') => { const e = el(id); if (e) e.style.display = display; };
    const addCurrent = (id) => { const e = el(id); if (e) e.classList.add('current'); };
    const setHref = (id, href) => { const e = el(id); if (e) e.href = href; };
    const setText = (id, text) => { const e = el(id); if (e) e.innerHTML = text; };

    const currentUrl = window.location.href;

    // Zajednički elementi za skrivanje (važe za sve regione osim ww-en)
    const hideForAllRegions = () => {
        hide('menu-timepieces');
        hide('timepieces-m');
        hide('menu-jewellery');
        hide('jewellery-m');
        hide('section-ladies');
        hide('fTudor');
        hide('fSwiss');
        hide('fMessika');
        hide('fRc');
        hide('fPd');
        // home page v3
        hide('section-spotlight');
        hide('section-brands');
        hide('section-recommends');
        hide('section-featured');

    };

    if (currentUrl.includes('/eu-hu/')) {
        setText('region-language-m', ' Magyarország és az EU országai | HU');
        setHref('social-ig', 'https://www.instagram.com/petitegeneve_budapest');
        hideForAllRegions();
        hide('section-latest');
        hide('m-menu-crown');
        hide('menu-crown');
        show('section-latest-rolex');
        addCurrent('geo-eu-hu');
    }

    if (currentUrl.includes('/eu-en/')) {
        setText('region-language-m', ' Hungary and EU countries | EN');
        setHref('social-ig', 'https://www.instagram.com/petitegeneve_budapest');
        hideForAllRegions();
        hide('section-latest');
        hide('m-menu-crown');
        hide('menu-crown');
        hide('f-crown');
        show('section-latest-rolex');
        addCurrent('geo-eu-en');
    }

    if (currentUrl.includes('/me-en/') || currentUrl.includes('/me-me/')) {
        setText('region-language-m', ' Montenegro | EN');
        setHref('social-ig', 'https://www.instagram.com/petitegeneve_portomontenegro');
        hideForAllRegions();
        hide('section-latest');
        hide('menu-careers');
        show('section-latest-rolex-me');
        addCurrent('geo-me-en');
    }

    if (currentUrl.includes('/ww-en/')) {
        setText('region-language-m', ' International | EN');
        show('section-latest-int');
        hide('section-latest');
    }

    if (currentUrl.includes('/rs-en/') || (!currentUrl.includes('/eu-') && !currentUrl.includes('/me-') && !currentUrl.includes('/ww-'))) {
        addCurrent('geo-rs-en');
    }
}

window.addEventListener('DOMContentLoaded', function () {
    handleLanguage();
});


const priceElements = document.querySelectorAll(".price-text");
priceElements.forEach(priceElement => {
    const price = parseFloat(priceElement.textContent);
    const formattedPrice = new Intl.NumberFormat('en-US', {minimumFractionDigits: 0, useGrouping: true}).format(price);
    const priceWithSeparator = formattedPrice.replace(/,/g, "'");
    priceElement.textContent = priceWithSeparator;
});


var didScroll;
var lastScrollTop = 0;
var delta = 1;
var navbarHeight = $('#navbar').outerHeight();
$(window).scroll(function (event) {
    didScroll = true;
});
setInterval(function () {
    if (didScroll) {
        hasScrolled();
        didScroll = false;
    }
}, 250);

var lastToggleTime = 0;
var toggleCooldown = 300;

function hasScrolled() {
    var st = $(this).scrollTop();
    var now = Date.now();

    if (Math.abs(lastScrollTop - st) <= delta)
        return;

    if (now - lastToggleTime < toggleCooldown) {
        lastScrollTop = st;
        return;
    }

    if (st > lastScrollTop && st > navbarHeight) {
        $('#navbar').removeClass('nav-down').addClass('nav-up');
        $('#rolex-nav').removeClass('rolex-nav--down').addClass('rolex-nav--up');
        $('#tudor-nav').removeClass('tudor-nav--down').addClass('tudor-nav--up');
        $('#swiss-nav').removeClass('swiss-nav--down').addClass('swiss-nav--up');
        $('#m-nav').removeClass('m-nav--down').addClass('m-nav--up');
        $('#rc-nav').removeClass('rc-nav--down').addClass('rc-nav--up');
        $('#p-nav').removeClass('p-nav--down').addClass('p-nav--up');
        $("#re-nav").removeClass("re-nav--down").addClass("re-nav--up");
        $("#cartier-nav").removeClass("cartier-nav--down").addClass("cartier-nav--up");
        lastToggleTime = now;
    } else {
        if (st + $(window).height() < $(document).height()) {
            $('#navbar').removeClass('nav-up').addClass('nav-down');
            $('#rolex-nav').removeClass('rolex-nav--up').addClass('rolex-nav--down');
            $('#tudor-nav').removeClass('tudor-nav--up').addClass('tudor-nav--down');
            $('#swiss-nav').removeClass('swiss-nav--up').addClass('swiss-nav--down');
            $('#m-nav').removeClass('m-nav--up').addClass('m-nav--down');
            $('#rc-nav').removeClass('rc-nav--up').addClass('rc-nav--down');
            $('#p-nav').removeClass('p-nav--up').addClass('p-nav--down');
            $("#re-nav").removeClass("re-nav--up").addClass("re-nav--down");
            $("#cartier-nav").removeClass("cartier-nav--up").addClass("cartier-nav--down");
            lastToggleTime = now;
        }
    }
    lastScrollTop = st;
}


function e(c) {
    const d = document.querySelector(`.${c}`);
    if (!d) return;
    d.addEventListener('wheel', e => (e.preventDefault(), d.scrollLeft += e.deltaY));
    d.addEventListener('touchmove', e => (e.preventDefault(), d.scrollLeft -= (e.changedTouches[0].clientX - d.t) , d.t = e.changedTouches[0].clientX));
    d.addEventListener('touchstart', e => d.t = e.touches[0].clientX);
}

e('header__link-list-track');

document.cookie = 'rlx-consent=false; path=/';
document.cookie = 'rlx-marketing=false; path=/';

window.addEventListener('CookiebotOnAccept', function (e) {
    document.cookie = 'rlx-consent=' + (Cookiebot.consent.statistics ? 'true' : 'false') + '; path=/; max-age=31536000';
    if (typeof _satellite !== 'undefined') {
        _satellite.setVar("Analyticsconsent", Cookiebot.consent.statistics ? "true" : "false");
    }
    document.cookie = 'rlx-marketing=' + (Cookiebot.consent.marketing ? 'true' : 'false') + '; path=/; max-age=31536000';
}, false);

window.addEventListener('CookiebotOnDecline', function (e) {
    document.cookie = 'rlx-consent=' + (Cookiebot.consent.statistics ? 'true' : 'false') + '; path=/; max-age=31536000';
    if (typeof _satellite !== 'undefined') {
        _satellite.setVar("Analyticsconsent", Cookiebot.consent.statistics ? "true" : "false");
    }
    document.cookie = 'rlx-marketing=' + (Cookiebot.consent.marketing ? 'true' : 'false') + '; path=/; max-age=31536000';
}, false);

window.addEventListener('CookiebotOnConsentReady', function (e) {
    document.cookie = 'rlx-consent=' + (Cookiebot.consent.statistics ? 'true' : 'false') + '; path=/; max-age=31536000';
    if (typeof _satellite !== 'undefined') {
        _satellite.setVar("Analyticsconsent", Cookiebot.consent.statistics ? "true" : "false");
    }
    document.cookie = 'rlx-marketing=' + (Cookiebot.consent.marketing ? 'true' : 'false') + '; path=/; max-age=31536000';
}, false);

(function () {
    // Proveri da li je URL "search-results" stranica
    if (window.location.href.includes("search-results")) {
      // Kreiraj <style> element
      const style = document.createElement("style");
      style.textContent = `
        .search-result .price {
          visibility: hidden !important;
        }
      `;
      // Ubaci CSS u <head>
      document.head.appendChild(style);
    }
  })();

function hideEmptyRolexSelection() {
  if (/\/rolex\/?$/.test(window.location.pathname)) {
    var style = document.createElement('style');
    style.textContent = `
      .re-container:has(.rolex-grid-list-empty.w-dyn-empty) {
        display: none;
      }
    `;
    document.head.appendChild(style);
  }
}
hideEmptyRolexSelection();