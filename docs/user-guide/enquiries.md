# Enquiries

When a visitor sends the contact form, two things happen:

1. The enquiry is saved in the admin, under **Enquiries**.
2. An email is sent to the people listed under **Enquiry emails**.

The visitor does not receive an email. They see a short confirmation message under the form.

## Reading enquiries

Open **Enquiries → Enquiries**. The newest is at the top. Click one to open it.

![An enquiry](images/enquiry.png)

Each enquiry has the visitor's **name**, **company email** and their **message**, if they wrote one (it is optional on the form), and two fields on the right:

- **Status:** New, Replied or Closed. It is there for the team to keep track. Change it once someone has answered.
- **Notification email:** whether the team was emailed about this enquiry. It is filled in automatically.

| Notification email says | Meaning |
| --- | --- |
| Sent | The email went out. |
| Failed | Something went wrong when sending. The enquiry itself is safe. Tell your developer. |
| Not sent: email is not set up on the server yet | The email service has not been connected. |
| Not sent: no addresses under Enquiry emails | Nobody is listed to receive enquiries. |

## Who receives the emails

Open **Enquiries → Enquiry emails**.

![The enquiry email settings](images/enquiry-emails.png)

- **Send new enquiries to:** add one row per person. Everyone listed gets each enquiry.
- **Email subject:** the visitor's name is added after it, for example "New website enquiry: Jane Smith".

To answer a visitor, just reply to the email: the reply goes to the visitor's address.

For security, the list may be limited to company email addresses. If an address is refused, that is why; ask your developer if it needs changing.

## The form itself

The form asks for a name, a company email and an optional message of up to 2,000 characters. The message is included in the email to the team. Personal addresses such as Gmail, Yahoo, Outlook and Hotmail are refused with the message "Please use your company email address." Your developer can switch this rule off, and it is off at the moment, so personal addresses are accepted for now.

The form is protected against automated spam. Most visitors never notice; occasionally one is asked to tick a box to confirm they are a person. Sending is also limited to five enquiries every ten minutes from the same visitor.

The wording around the form is edited on the page: **Pages → Home → Contact form**.

- **Text tab:** the headline, the line under it and the text.
- **Form tab:** the text on the send button, the **message after sending** and the **message if sending fails**.
