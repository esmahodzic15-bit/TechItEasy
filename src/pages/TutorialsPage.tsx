import { useState } from "react";
import { Link } from "react-router";

const tutorials = [
  {
    title: "Connect to Wi-Fi",
    description:
      "Wi-Fi allows you to connect your phone to the internet without using mobile data. You will need the name and password of your Wi-Fi network.",

    image:
      "https://cdsassets.apple.com/live/7WUAS350/images/ios/ios-27-iphone-17-pro-settings-wifi.png",

    example: "Settings → Wi-Fi → Home Wi-Fi → Connect",

    steps: [
      "Find the Settings application on your phone. Its icon usually looks like a small gear.",
      "If you have an iPhone, select Wi-Fi. If you have an Android phone, look for Connections or Network & Internet.",
      "Turn on Wi-Fi by tapping the switch next to it.",
      "Wait a few seconds until a list of available networks appears.",
      "Choose your home network. Its name is often written on the back or bottom of your internet router.",
      "Enter your Wi-Fi password carefully. Remember that capital and small letters are different.",
      "Press Connect or Join and wait for the connection to finish.",
      "Open your internet browser and try visiting a website to check whether your internet is working.",
    ],

    tip: "If you cannot connect, check your password again and move closer to your router.",
  },

  {
    title: "Increase text size",
    description:
      "If you have difficulty reading small letters, you can make the text on your phone larger without changing the phone itself.",

    image: "/images/changetext.png",

    example: "Small text size  --->--- Large text size ",

    steps: [
      "Open the Settings application on your phone.",
      "On an iPhone, select Display & Brightness and then Text Size.",
      "On Android, search for Font size inside Settings.",
      "You will see a horizontal line with a small circle that you can move. This is called a slider.",
      "Move the circle to the right to make the letters bigger.",
      "Move it to the left if you want smaller letters.",
      "Open your messages and check whether the new text size is comfortable for reading.",
    ],

    tip: "You can also use the + and − buttons at the top of THIS website to change the text size on this website.",
  },

  {
    title: "Make a video call",
    description:
      "A video call allows you to see and hear another person through your phone. This example explains how to make a video call using WhatsApp or Viber.",

    image: "",

    example: "WhatsApp/Viber → Chats → Select a person → 📹",

    steps: [
      "Make sure your phone is connected to Wi-Fi or mobile internet.",
      "Open WhatsApp. Look for the green application with a white telephone symbol.",
      "If you are calling from viber look for purple application with telephone symbol.",
      "Select the person you want to call from your conversations.",
      "Check their name at the top of the screen to make sure you selected the correct person.",
      <>
      "Find the video camera symbol in the upper part of the screen of either application and tap it."
      <span style={{
       display: "flex",
       gap: "15px",
       marginTop: "10px",
       alignItems: "flex-start"
     }}>
     <img
       src="/images/vibercall.jpg"
       alt="Viber call"
       style={{ width: "200px", height:"120px", objectFit:"cover" }}
        />
     <img
       src="/images/whatsapp.png"
       alt="WhatsApp call"
       style={{ width: "200px", height:"120px", objectFit:"cover" }}
      />
     </span>
       </>,
      "If WhatsApp or Viber asks for permission to use your camera and microphone, allow access while using the application.",
      "Wait for the other person to answer your call.",
      "Hold your phone in front of your face so the other person can see you clearly.",
      "When you finish talking, press the red telephone button to end the call.",
    ],

    tip: "If the other person cannot hear you, check whether your microphone is muted. A crossed-out microphone means that your sound is turned off.",
  },

  {
    title: "Recognize suspicious messages",
    description:
      "Some messages are sent by scammers who pretend to be banks, delivery companies or people you know. Their goal may be to steal your money or personal information.",

    image: "/images/sus.jpg",

    example: " URGENT! Your package is blocked. Pay immediately using this link!",

    steps: [
      "Read the message carefully before doing anything.",
      "Check whether you recognize the sender and whether you were expecting the message.",
      "Be careful if the message asks you to act immediately or threatens to close your account.",
      "Do not open suspicious links or unexpected attachments.",
      "Never send your passwords, card PIN or verification codes to another person.",
      "If the message claims to be from your bank, contact the bank using its official phone number instead.",
      "Ask someone you trust for help if you are unsure.",
      "Report the message as spam and block the sender if you confirm that it is a scam.",
    ],

    tip: "If you have already shared banking details with a suspicious sender, contact your bank immediately using a trusted phone number.",
  },

  {
    title: "Send an email",
    description:
      "An email is an electronic message that you can send to another person through the internet. You can also include photographs and documents.",

    image: "",

    example: "To: ana@example.com | Subject: Sunday lunch",

    steps: [
      "Open your email application, such as Gmail.",
      <>
      "Find the Compose or New message button. It often has a pencil symbol."
      <img
       src="/images/email.jpg"
       alt="Email Composing"
       style={{ display: "block", width: "200px", maxWidth: "100%", marginTop: "10px" }}
        />
      </>,
      "In the To field, enter the email address of the person receiving your message.",
      <>
      "In the Subject field, write a short title describing your message."
      <img
       src="/images/email2.jpg"
       alt="Email Sending"
       style={{ display: "block", width: "200px", maxWidth: "100%", marginTop: "10px" }}
        />
      </>,
      "Tap the large empty area below the subject and write your message.",
      "If you want to include a photograph or document, press the paperclip symbol and choose a file.",
      "Check that you entered the correct email address and attached the correct file.",
      "Press the Send button, which often looks like a paper plane.",
      "Open the Sent folder to check whether your email was sent.",
    ],

    tip: "If you accidentally close your message before sending it, look in the Drafts folder. Your unfinished message may have been saved there.",
  },

  {
    title: "Save a new contact",
    description:
      "Saving a contact allows you to call someone by searching for their name instead of remembering their entire phone number.",

    image: "",

    example: "Contacts → + → Name → Phone number → Save",

    steps: [
      "Open the Contacts application on your phone.",
      "Look for a plus sign or a button called Create contact.",
      <>
      "Tap the name field and enter the person's first and last name."
      <img
       src="/images/savenewcontact.png"
       alt="Saving contact"
       style={{ display: "block", width: "200px", maxWidth: "100%", marginTop: "10px" }}
        />
      </>,
      "Find the Phone field and enter their phone number.",
      "Check that you entered every digit correctly.",
      "Press Save, Done or the check mark in the upper part of the screen.",
      "Return to your contacts and search for the person's name to make sure it was saved.",
    ],

    tip: "If you entered the wrong number, open the contact and select Edit. You do not need to create a new contact.",
  },

  {
    title: "Send a photo on WhatsApp",
    description:
      "WhatsApp allows you to share photographs with your family and friends without sending an email.",

    image: "/images/sendwaphoto.jpg",

    example: "WhatsApp → Chat → + or link → Gallery → Send",

    steps: [
      "Open WhatsApp and choose the person you want to send a photograph to.",
      "Check the person's name at the top of the conversation.",
      "On an iPhone, press the plus sign beside the message field. On Android, look for the paperclip.",
      "Choose Photos or Gallery to open the pictures saved on your phone.",
      "Find the photograph you want to share and tap it.",
      "Check the preview to make sure you selected the correct picture.",
      "You can write a short description underneath the photograph if you want.",
      "Press the Send arrow and wait for the picture to appear in the conversation.",
    ],

    tip: "Always check who will receive the photograph. Avoid sending pictures containing private documents, passwords or banking information.",
  },

  {
    title: "Find downloaded files on a computer",
    description:
      "When you download a document or photograph from the internet, your computer usually saves it in a folder called Downloads. These instructions are for Windows computers.",

    image:
      "/images/down.png",

    example: "File Explorer → Downloads → Your document",

    steps: [
      "Look at the bottom of your computer screen for a yellow folder icon.",
      "Click the folder once to open File Explorer. You can also press the Windows key and E together.",
      "Look at the left side of the window and find Downloads.",
      "Click Downloads to display the files saved in that folder.",
      "Look for the name of the document or photograph you downloaded.",
      "If there are many files, use the search box in the upper part of the window.",
      "Double-click the file you recognize to open it. This means pressing the left mouse button twice quickly.",
    ],

    tip: "If you cannot find your download, open Chrome or Edge and press Ctrl + J to see your recent downloads. Only open files from sources you trust.",
  },
];

export default function TutorialsPage() {
  const [search, setSearch] = useState("");

  const filteredTutorials = tutorials.filter((tutorial) => {
    const text = tutorial.title + " " + tutorial.description;

    return text.toLowerCase().includes(search.toLowerCase().trim());
  });

  return (
    <>
      <h1>Simple technology tutorials</h1>

      <p>
        Learn how to use your phone, computer and the internet at your
        own pace. Select a tutorial below to see detailed instructions.
        You can check off each step as you complete it.
      </p>

      <label htmlFor="tutorialSearch">
        What would you like to learn?
      </label>

      <input
        id="tutorialSearch"
        type="search"
        placeholder="Search tutorials..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredTutorials.map((tutorial) => (
        <details key={tutorial.title}>
          <summary> {tutorial.title}</summary>

          <p>{tutorial.description}</p>

          {tutorial.image && (
            <img
              src={tutorial.image}
              alt={tutorial.title + " example screen"}
              loading="lazy"
              style={{
                width: "100%",
                maxWidth: "350px",
                display: "block",
                margin: "20px auto",
                borderRadius: "12px",
              }}
            />
          )}

          <div
            style={{
              backgroundColor: "#dbf2fc",
              padding: "16px",
              borderRadius: "12px",
              marginBottom: "20px",
              overflowWrap: "anywhere",
            }}
          >
            <strong>Example:</strong>
            <p>{tutorial.example}</p>
          </div>

          <h3>Step-by-step instructions</h3>

          {tutorial.steps.map((step, index) => (
            <label
              key={index}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: "18px",
                fontWeight: "normal",
                cursor: "pointer",
              }}
            >
              

              <span>
                <strong>{index + 1}.</strong> {step}
              </span>
            </label>
          ))}

          <div
            style={{
              backgroundColor: "#ffe8ee",
              padding: "16px",
              borderRadius: "12px",
              marginTop: "20px",
            }}
          >
            <strong>Helpful tip:</strong>
            <p>{tutorial.tip}</p>
          </div>
        </details>
      ))}

      {filteredTutorials.length === 0 && (
        <p>No tutorials found. Try another search.</p>
      )}

      <div className="actions">
        <Link className="button" to="/help">
          I still need help
        </Link>
      </div>
    </>
  );
}