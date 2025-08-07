/// <reference types="cypress" />

import Form from "../../pageObjects/Form";
import formData from "../../fixtures/forms.json";

describe("form testing", () => {
  const form = new Form();

  beforeEach(() => {
    cy.visit("/");
  });

  context("happy path", () => {
    it("fill out the form valid data", () => {
      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getHappyTextSubmittingForm()
        .should("have.text", formData.happyTextSubmittingForm);
    });
  });

  context("negative case", () => {
    it("sending with invalid email", () => {
      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.invalidEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getUserEmail()
        .should("have.css", "border-color", formData.colorRed);
    });
  });

  context("UI elements interaction", () => {
    it("interaction with radio buttons", () => {
      form
        .checkGenderOther()
        .getRadioButtonGenderOther()
        .should("exist")
        .and("be.checked");
    });

    it("interaction with checkboxes hobbies music", () => {
      form
        .checkHobbiesMusic()
        .getCheckboxHobbiesMusic()
        .should("exist")
        .and("be.checked");
    });

    it("interaction with checkboxes hobbies reading", () => {
      form
        .checkHobbiesReading()
        .getCheckboxHobbiesReading()
        .should("exist")
        .and("be.checked");
    });

    it("interaction with datepicker", () => {
      form
        .typeDateOfBirth(formData.dateOfBirth)
        .getDateOfBirth()
        .should("be.visible")
        .and("have.value", formData.dateOfBirth);
    });

    it("visible datepicker", () => {
      form
        .typeDateOfBirth(formData.dateOfBirth)
        .getDatepicker()
        .should("be.visible");
    });

    it("interaction with dropdowns select state", () => {
      form
        .clickSelectState()
        .clickStateNRC()
        .getValueSelectState()
        .should("be.visible")
        .and("have.text", formData.state[0]);
    });

    it("interaction with dropdowns select city", () => {
      form
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .getValueSelectCity()
        .should("be.visible")
        .and("have.text", formData.cityNCR[0]);
    });
  });

  context("validation of mandatory fields", () => {
    it("sending with empty first name", () => {
      form
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getFirstName()
        .should("have.css", "border-color", formData.colorRed);
    });

    it("sending with empty last name", () => {
      form
        .typeFirstName(formData.firstName)
        .typeUserEmail(formData.userEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getLastName()
        .should("have.css", "border-color", formData.colorRed);
    });

    it("sending with empty gender", () => {
      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getLabelGenderMale()
        .should("have.css", "color", formData.colorRed);
      form
        .getLabelGenderFemale()
        .should("have.css", "color", formData.colorRed);
      form.getLabelGenderOther().should("have.css", "color", formData.colorRed);
    });

    it("sending with empty phone number", () => {
      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .typeSubjects(formData.subjects)
        .checkGenderMale()
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getPhoneNumber()
        .should("have.css", "border-color", formData.colorRed);
    });

    it("sending with empty email", () => {
      cy.log(formData.textError);

      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getUserEmail()
        .should("have.css", "border-color", formData.colorRed);
    });

    it("sending with empty hobbies", () => {
      cy.log(formData.textError);

      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getLabelHobbiesMusic()
        .should("have.css", "color", formData.colorRed);
      form
        .getLabelHobbiesReading()
        .should("have.css", "color", formData.colorRed);
      form
        .getLabelHobbiesSport()
        .should("have.css", "color", formData.colorRed);
    });

    it("sending with empty current address", () => {
      cy.log(formData.textError);

      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getCurrentAddress()
        .should("have.css", "border-color", formData.colorRed);
    });
  });

  context("big data", () => {
    it("display address in modal window with results", () => {
      form
        .typeFirstName(formData.firstName)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.bigText)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getTableAddress()
        .should("have.text", formData.bigText)
        .and("be.visible");
    });

    it("display first name in modal window with results", () => {
      form
        .typeFirstName(formData.bigText)
        .typeLastName(formData.lastName)
        .typeUserEmail(formData.userEmail)
        .checkGenderMale()
        .typePhoneNumber(formData.phoneNumber)
        .typeSubjects(formData.subjects)
        .checkHobbiesSport()
        .checkHobbiesMusic()
        .selectFileOfUploadPicture(formData.imageURL)
        .typeCurrentAddress(formData.address)
        .clickSelectState()
        .clickStateNRC()
        .clickSelectCity()
        .clickCityDelhi()
        .typeDateOfBirth(formData.dateOfBirth)
        .clickButtonSubmit()
        .getTableStudentName()
        .should("contain.text", formData.bigText)
        .and("be.visible");
    });
  });
});
