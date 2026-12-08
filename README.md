# Portfolio

## Contactformulier instellen

Het formulier verstuurt berichten via [EmailJS](https://www.emailjs.com/).
Zonder configuratie blijft de verzendknop uitgeschakeld.

1. Maak een EmailJS-account aan en koppel je e-mailaccount via **Email Services**.
   Noteer de Service ID.
2. Maak bij **Email Templates** een template aan en noteer de Template ID.
   Stel het ontvangstadres in de template zelf vast in op je eigen e-mailadres.
   Gebruik `{{subject}}` als onderwerp, `{{reply_to}}` als Reply-To en
   bijvoorbeeld deze inhoud:

   ```text
   Van: {{from_name}} ({{from_email}})

   {{message}}
   ```

   Gebruik als afzender het adres van je gekoppelde e-mailservice, niet het
   adres dat een bezoeker invult. Het formulier stuurt ook `{{to_email}}` mee,
   maar gebruik voor nieuwe templates een vast ontvangstadres om te voorkomen
   dat bezoekers zelf de ontvanger kunnen aanpassen.
3. Kopieer `.env.example` naar `.env.local` en vul de vier waarden in:

   ```text
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=je_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=je_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=je_public_key
   NEXT_PUBLIC_CONTACT_EMAIL=je_e-mailadres
   ```

   De public key vind je in je EmailJS-account. Deze waarden zijn zichtbaar
   voor bezoekers; plaats hier **nooit** je EmailJS private key. Het
   e-mailadres wordt ook op de website getoond.
4. Herstart de ontwikkelserver. Stel dezelfde vier variabelen ook in bij je
   hostingprovider, zoals Vercel, en maak daarna een nieuwe deployment.
5. Verstuur een testbericht en controleer je inbox en spammap. Controleer ook
   of antwoorden naar het adres van de bezoeker gaan. Beperk in EmailJS waar
   mogelijk de toegestane website-origin en stel spambeveiliging in.
