# Acceptance Criteria

## Feature: Client Information Verification

**US1:** Search for a client using their complete name or PhilHealth PIN.

- **AC1.1:** The system must allow users to enter the client's First Name, Middle Name, and Last Name to search for a matching record.
- **AC1.2:** The system must allow users to search using a PhilHealth Identification Number (PIN) when searching by name is not possible.
- **AC1.3:** The system must display the matching client's information and registration status.
- **AC1.4:** The system must display a clear message when no matching client record is found.

## Feature: Member Registration and Information Correction

**US2:** Enter personal information through the Member Registration form.

- **AC2.1:** The system must provide a separate Member Registration page where users can enter their personal information.
- **AC2.2:** The form must allow users to provide an existing PhilHealth PIN or leave the field blank if they do not have one.
- **AC2.3:** The form must provide the personal information fields needed for the registration or information correction demonstration.
- **AC2.4:** The form must allow users to enter information for dependent children under 18, where applicable.

## Feature: Additional Family Information

**US3:** Provide additional family information through optional fields.

- **AC3.1:** The system must provide separate First Name, Middle Name, and Last Name fields for the spouse's information.
- **AC3.2:** The system must provide separate First Name, Middle Name, and Maiden Last Name fields for the mother's maiden name.
- **AC3.3:** All spouse and mother's maiden name fields must be optional.
- **AC3.4:** The system must allow users to leave these optional fields blank without displaying required-field validation errors.

## General Acceptance Criteria

- The website must have a clear and professional interface.
- The website must be usable on desktop, tablet, and mobile screens.
- The existing client verification and registration features must remain functional.
- The website must display understandable labels, instructions, and messages.
