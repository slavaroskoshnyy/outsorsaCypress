class Form {
  getFirstName = () => cy.get("input#firstName");
  getLastName = () => cy.get("input#lastName");

  getUserEmail = () => cy.get("input#userEmail");

  getRadioButtonGenderMale = () => cy.get("#gender-radio-1");
  getRadioButtonGenderFemale = () => cy.get("#gender-radio-2");
  getRadioButtonGenderOther = () => cy.get("#gender-radio-3");
  getLabelGenderMale = () => cy.get("label[for='gender-radio-1']");
  getLabelGenderFemale = () => cy.get("label[for='gender-radio-2']");
  getLabelGenderOther = () => cy.get("label[for='gender-radio-3']");

  getPhoneNumber = () => cy.get("input#userNumber");

  getDateOfBirth = () => cy.get("input#dateOfBirthInput");
  getDatepicker = () => cy.get(".react-datepicker");

  getSubjects = () => cy.get("#subjectsContainer");

  getCheckboxHobbiesSport = () => cy.get("#hobbies-checkbox-1");
  getCheckboxHobbiesReading = () => cy.get("#hobbies-checkbox-2");
  getCheckboxHobbiesMusic = () => cy.get("#hobbies-checkbox-3");
  getLabelHobbiesSport = () => cy.get("label[for='hobbies-checkbox-1']");
  getLabelHobbiesReading = () => cy.get("label[for='hobbies-checkbox-2']");
  getLabelHobbiesMusic = () => cy.get("label[for='hobbies-checkbox-3']");

  getUploadPicture = () => cy.get("#uploadPicture");
  getCurrentAddress = () => cy.get("#currentAddress");

  getSelectState = () => cy.get("#state");
  getValueSelectState = () => cy.get("#state > div > div > div");
  getStateNCR = () => cy.get("#react-select-3-option-0");

  getSelectCity = () => cy.get("#city");
  getValueSelectCity = () => cy.get("#city > div > div > div");
  getCityDelhi = () => cy.get("#react-select-4-option-0");

  getButtonSubmit = () => cy.get("#submit");

  getHappyTextSubmittingForm = () => cy.get("#example-modal-sizes-title-lg");

  getTableStudentName = () =>
    cy.get("table.table tr").contains("Student Name").next();
  getTableAddress = () => cy.get("table.table tr").contains("Address").next();

  typeFirstName(firstName) {
    this.getFirstName().type(firstName);
    return this;
  }

  typeLastName(lastName) {
    this.getLastName().type(lastName);
    return this;
  }

  typeUserEmail(email) {
    this.getUserEmail().type(email);
    return this;
  }

  checkGenderMale() {
    this.getLabelGenderMale().click();
    return this;
  }

  checkGenderFemale() {
    this.getLabelGenderFemale().click();
    return this;
  }

  checkGenderOther() {
    this.getLabelGenderOther().click();
    return this;
  }

  typePhoneNumber(phone) {
    this.getPhoneNumber().type(phone);
    return this;
  }

  typeDateOfBirth(dateOfBirth) {
    this.getDateOfBirth().type(`{selectall}${dateOfBirth}`);
    return this;
  }

  typeSubjects(subjects) {
    this.getSubjects().type(subjects);
    return this;
  }

  checkHobbiesSport() {
    this.getLabelHobbiesSport().click();
    return this;
  }

  checkHobbiesReading() {
    this.getLabelHobbiesReading().click();
    return this;
  }

  checkHobbiesMusic() {
    this.getLabelHobbiesMusic().click();
    return this;
  }

  selectFileOfUploadPicture(imageURL) {
    this.getUploadPicture().selectFile(imageURL);
    return this;
  }

  typeCurrentAddress(address) {
    this.getCurrentAddress().type(address);
    return this;
  }

  clickSelectState() {
    this.getSelectState().click();
    return this;
  }
  clickStateNRC() {
    this.getStateNCR().click();
    return this;
  }
  clickSelectCity() {
    this.getSelectCity().click();
    return this;
  }

  clickCityDelhi() {
    this.getCityDelhi().click();
    return this;
  }

  clickButtonSubmit() {
    this.getButtonSubmit().click();
    return this;
  }
}

export default Form;
