import React from "react";
import "../Campus Automation/CampusAutomation.css";
import slide1 from "../Campus Automation/images/slide1.png";
import arrow from "../Campus Automation/images/arrow-up-right.png";
import Group_17428 from "../Campus Automation/images/Group_17428.png";
import Group_17418 from "../Campus Automation/images/Group_17418.png";
import image from "../Campus Automation/images/image.png";
import training from "../Campus Automation/images/training.png";
import productivity from "../Campus Automation/images/productivity.png";
import unlocked from "../Campus Automation/images/unlocked.png";
import Student_registration from "../Campus Automation/images/Student-registration.png";
import Group_Study from "../Campus Automation/images/Group-Study.png";
import Year_Wise_Intake from "../Campus Automation/images/Year_Wise_Intake.png";
import EnquiryAdmission_Form from "../Campus Automation/images/EnquiryAdmission_Form.png";
import Profile_image from "../Campus Automation/images/Profile_image.png";
import study_abroad from "../Campus Automation/images/study_abroad.png";
import Untitled_design from "../Campus Automation/images/Untitled_design.png";
import Reports_Indian from "../Campus Automation/images/Reports_Indian.png";
import student_relationship from "../Campus Automation/images/student_relationship.png";

function CampusAutomation() {
  return (
    <>
      {/* First Section Full image */}
      <div class="row">
        <div class="col-lg-12 col-xl-12 col-md-12 col-sm-12 mb-4 image-container">
          <img
            src={slide1}
            alt=""
            className="img-fluid"
            style={{ height: "100%" }}
          />
          <h2 className="gloock-regular text-start text-white banner-text">
            Campus Automation
          </h2>
          <img
            className="img-fluid vector_image d-none d-sm-block"
            src={Group_17418}
            alt=""
          />
          <p className="unbounded text-start text-white banner-para d-none d-sm-block">
            Offer a wide range of services <br />
            to help businesses establish.
          </p>
        </div>
      </div>
      {/* First Section Full image */}

      <div className="container">
        {/* Second - Section Main Features starts */}
        <div className="row mb-4">
          <h1 className="gloock-regular text-center">Main Features</h1>
          <p className="unbounded mb-4">
            <span style={{ color: "#C81E61", paddingRight: "5px" }}>//</span>
            Main Feature of Manage Your University is that it maintains every
            data
            <br />
            Session wise. Other features are explained module wise as follows:
          </p>
          <p
            className="unbounded text-center fw-bold mb-4"
            style={{ fontSize: "26px" }}
          >
            Employee (Staff) Registration
          </p>

          {/* First Card of features starts*/}

          <div className="col-lg-12 col-md-12 col-sm-12 mb-4 text-start">
            <div className="main-feature-container-1 animated-card p-5">
              <img src={image} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular text-start mt-4 mb-4">
                1. Employee Registration:
              </h3>
              <div className="row">
                <div className="col-lg-6 col-md-6 col-sm-12">
                  <p className="unbounded">
                    <b>+</b> Employee Role
                  </p>
                  <p className="unbounded">
                    <b>+</b> Institute Departments
                  </p>
                  <p className="unbounded">
                    <b>+</b> Add/Modify Employee
                  </p>
                  <p className="unbounded">
                    <b>+</b> Import Employee via CSV
                  </p>
                  <p className="unbounded">
                    <b>+</b> Ordering Employee List as per Hierarchy
                  </p>
                  <p className="unbounded">
                    <b>+</b> Send Login Details on Registered Email
                  </p>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12">
                  <p className="unbounded">
                    <b>+</b> Lock & Unlock Access
                  </p>
                  <p className="unbounded">
                    <b>+</b> Update Default Stream
                  </p>
                  <p className="unbounded">
                    <b>+</b> Export Employee(s) List
                  </p>
                  <p className="unbounded">
                    <b>+</b> Reset Password
                  </p>
                  <p className="unbounded">
                    <b>+</b> Update Alternate Email ID for OTP
                  </p>
                  <p className="unbounded">
                    <b>+</b> Search Employee using filter (Name, Branch, etc)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* First Card of features ends*/}

          {/* Second Card of features starts*/}
          <div className="col lg-6 col-md-6 col-sm-12 mb-4 text-start">
            <div className="main-feature-container-2 animated-card p-5 h-100">
              <img src={training} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular text-start mt-4 mb-4">
                2. Employee Access Management:
              </h3>
              <p className="unbounded">
                <b>+</b> Department-wise Module-wise Access to Employees
              </p>
            </div>
          </div>
          <div className="col lg-6 col-md-6 col-sm-12 mb-4 text-start">
            <div className="main-feature-container-3 animated-card p-5 h-100">
              <img src={productivity} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular text-start mt-4 mb-4">
                3. Institute Settings:
              </h3>
              <p className="unbounded">
                <b>+</b> Add / Modify Institute Name, Logo, Vision Mission, etc
                Department-wise add/modify the logo, Stream Code, Academic Year,
                etc
              </p>
            </div>
          </div>
          {/* Second Card of features ends*/}

          {/* Third Card of features starts*/}
          <div className="col-lg-12 col-md-12 col-sm-12 mb-4 text-start">
            <div className="main-feature-container-4 animated-card p-5">
              <img src={unlocked} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular text-start mt-4 mb-4">
                4. Lock/Unlock Access:
              </h3>
              <div className="row">
                <div className="col-lg-6 col-md-6 col-sm-12">
                  <p className="unbounded">
                    <b>+</b> Lock course outcome
                  </p>
                  <p className="unbounded">
                    <b>+</b> Lock course outcome mapping
                  </p>
                  <p className="unbounded">
                    <b>+</b> Compulsory Selection - Course Outcome and Bloom's
                    Level (Assignment/ Internal Test)
                  </p>
                  <p className="unbounded">
                    <b>+</b> Compulsory Selection - Performance Indicator
                    (Assignment/ Internal Test)
                  </p>
                  <p className="unbounded">
                    <b>+</b> Compulsory Selection - Syllabus Selection
                    (Assignment / Internal Test)
                  </p>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12">
                  <p className="unbounded">
                    <b>+</b> Allow Instructor To Grant Late Submission of
                    Assignment
                  </p>
                  <p className="unbounded">
                    <b>+</b> Allow Instructor To Upload The Assignment On Behalf
                    of Student
                  </p>
                  <p className="unbounded">
                    <b>+</b> Allow Instructor To Reset Assignment
                  </p>
                  <p className="unbounded">
                    <b>+</b> Allow Instructor To Reset Assignment After Grading
                  </p>
                  <p className="unbounded">
                    <b>+</b> Allow Multiple Threshold For Outcome Attainment
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Third Card of features ends*/}
        </div>
        {/* Second - Section Main Features ends */}

        {/* 3rd Section -   Crafting Engaging Campaigns // Starts */}
        <div
          className="row mb-4 p-4 rounded-3"
          style={{ backgroundColor: "#00203E" }}
        >
          <p className="unbounded mb-0 text-white">
            <span style={{ color: "#C81E61", paddingRight: "5px" }}>//</span>
            Crafting Engaging Campaigns
          </p>
          <h1 className="gloock-regular text-center text-white mb-4">
            Admission | Submodule And Its
          </h1>

          {/* First box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={Student_registration}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">
                1. Registered Students
              </h3>
              <p class="unbounded m-0">
                <b>+</b> Register New Student
              </p>
              <p class="unbounded m-0">
                <b>+</b> Bulk student registration using CSV
              </p>
              <p class="unbounded m-0">
                <b>+</b> Customize Registration Form
              </p>
              <p class="unbounded m-0">
                <b>+</b> Update individual student details
              </p>
              <p class="unbounded m-0">
                <b>+</b> Bulk update student details
              </p>
              <p class="unbounded m-0">
                <b>+</b> Customize student list columns
              </p>
              <p class="unbounded m-0">
                <b>+</b> Search student- (Basic + Advanced Filters)
              </p>
              <p class="unbounded m-0">
                <b>+</b> Export student data
              </p>
            </div>
          </div>

          {/* First box */}

          {/* Second box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={Group_Study}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">
                2. Groups/ Semesters
              </h3>
              <p class="unbounded m-0">
                <b>+</b> Add Group/Semester
              </p>
              <p class="unbounded m-0">
                <b>+</b> Year/ Parent Group
              </p>
              <p class="unbounded m-0">
                <b>+</b> Add students of the group / semester
              </p>
              <p class="unbounded m-0">
                <b>+</b> View students of the group / semester
              </p>
              <p class="unbounded m-0">
                <b>+</b> Update group/semester students details using CSV import
              </p>
              <p class="unbounded m-0">
                <b>+</b> Add Subgroup/ Practical Batches
              </p>
              <p class="unbounded m-0">
                <b>+</b> View Subgroup/Practical Batches
              </p>
              <p class="unbounded m-0">
                <b>+</b> Add Students of the subgroup/ practical batches
              </p>
              <p class="unbounded m-0">
                <b>+</b> View students of the Subgroup / practical batches
              </p>
              <p class="unbounded m-0">
                <b>+</b> Update Subgroup / Practical Batches students details
                using CSV import
              </p>
              <p class="unbounded m-0">
                <b>+</b> Send Student Login Details, Download Student Password
              </p>
              <p class="unbounded m-0">
                <b>+</b> Send Parents Login Details & Download Parent Password
              </p>
              <p class="unbounded m-0">
                <b>+</b> Link Subgroupto Group
              </p>
              <p class="unbounded m-0">
                <b>+</b> Active-Inactive Group
              </p>
              <p class="unbounded m-0">
                <b>+</b> Unlink Subgroup from Group
              </p>
            </div>
          </div>

          {/* Second box */}

          {/* Third box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={Year_Wise_Intake}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">3. Year-Wise Intake</h3>
              <p class="unbounded m-0">
                <b>+</b> Add/Modify Year-wise Intake
              </p>
              <p class="unbounded m-0">
                <b>+</b> Add/Modify Category-wise Intake
              </p>
            </div>
          </div>

          {/* Third box */}

          {/* Fourth box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={EnquiryAdmission_Form}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">
                4. Enquiry/Admission Form
              </h3>
              <p class="unbounded m-0">
                <b>+</b> Add / Modify Enquiry form
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Category - Add/ Modify
              </p>
              <p class="unbounded m-0">
                <b>+</b> FormFields
              </p>
              <p class="unbounded m-0">
                <b>+</b> View Form Responses
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Register as student
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Check Registration Status
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Send Email
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Update Status
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Update Transaction
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Update Amount
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Fee Remittance
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response -Add Response
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Customize Receipt
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Print and Modify Status
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Document Verification
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Response - Email Communication
              </p>
              <p class="unbounded m-0">
                <b>+</b> Transaction Logs
              </p>
            </div>
          </div>

          {/* Fourth box */}

          {/* Fifth box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={Profile_image}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">5. Profile</h3>
              <p class="unbounded m-0">
                <b>+</b> Add Template
              </p>
              <p class="unbounded m-0">
                <b>+</b> Template Fields
              </p>
              <p class="unbounded m-0">
                <b>+</b> Assignees
              </p>
              <p class="unbounded m-0">
                <b>+</b> View Semester wise student profile
              </p>
              <p class="unbounded m-0">
                <b>+</b> Assign profile template
              </p>
              <p class="unbounded m-0">
                <b>+</b> Unassign profile template
              </p>
              <p class="unbounded m-0">
                <b>+</b> Export Student Profiles
              </p>
              <p class="unbounded m-0">
                <b>+</b> View Approval History
              </p>
            </div>
          </div>

          {/* Fifth box */}

          {/* Sixth box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={study_abroad}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">6. Applications</h3>
              <p class="unbounded m-0">
                <b>+</b> Add Application Form
              </p>
              <p class="unbounded m-0">
                <b>+</b> View Form
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Category
              </p>
              <p class="unbounded m-0">
                <b>+</b> Form Fields
              </p>
              <p class="unbounded m-0">
                <b>+</b> Application preview
              </p>
              <p class="unbounded m-0">
                <b>+</b> Mark as Active
              </p>
              <p class="unbounded m-0">
                <b>+</b> Mark as Inactive
              </p>
              <p class="unbounded m-0">
                <b>+</b> Assign Form to Students
              </p>
              <p class="unbounded m-0">
                <b>+</b> Filter
              </p>
            </div>
          </div>

          {/* Sixth box */}

          {/* Seventh box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={Untitled_design}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">7. Year-Wise Intake</h3>
              <p class="unbounded m-0">
                <b>+</b> Settings - Admission Type, Admission Batch, Admission
              </p>
              <p class="unbounded m-0">
                <b>+</b> Status, Category, Payment Category, Religion, Series,
                Student Type
              </p>
              <p class="unbounded m-0">
                <b>+</b> Admission Type - e.g. CAP, Institutional Level, Against
                CAP
              </p>
              <p class="unbounded m-0">
                <b>+</b> Admission Batch- e.g. 2020-21,2021-22,2022-23
              </p>
              <p class="unbounded m-0">
                <b>+</b> Admission Status - e.g. Confirmed, Provisional,
                Cancelled
              </p>
              <p class="unbounded m-0">
                <b>+</b> Category
              </p>
              <p class="unbounded m-0">
                <b>+</b> Payment Category
              </p>
              <p class="unbounded m-0">
                <b>+</b> Religion
              </p>
              <p class="unbounded m-0">
                <b>+</b> Series
              </p>
              <p class="unbounded m-0">
                <b>+</b> Student Type
              </p>
            </div>
          </div>

          {/* Seventh box */}

          {/* Eight box */}

          <div className="col-lg-6 col-md-6 col-sm-12 mb-2 text-start mb-4">
            <div className="internal-container h-100 p-4 bg-white rounded-3">
              <img
                src={Reports_Indian}
                alt="Student-registration"
                className="img-fluid mb-3 flip-image"
              />

              <h3 className="gloock-regular text-start">8. Reports</h3>
              <p class="unbounded m-0">
                <b>+</b> Admission Reports
              </p>
              <p class="unbounded m-0">
                <b>+</b> Admission List Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Category-wise admission report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Admission Type Wise Admission Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Gender-wise Admission Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Admission Group Details Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Locked/ Unlocked Student Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Department Semester-Wise Students Count Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Average Enrollment Percentage Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Average Percentage of Seats filled against Seats
                Reserved for
              </p>
              <p class="unbounded m-0">
                <b>+</b> Various Categories Report
              </p>
              <p class="unbounded m-0">
                <b>+</b> Year-wise Student Count Report
              </p>
            </div>
          </div>

          {/* Eigthth Box */}
        </div>
        {/* 3rd Section -   Crafting Engaging Campaigns // Ends */}

        {/* 4th Section - Course Management (Academic Planning) Starts*/}
        <div
          className="row p-4 mb-4 g-0 rounded-3 text-start"
          style={{ backgroundColor: "#E4EFFD" }}
        >
          <h2 className="gloock-regular text-center fw-bold mb-4">
            Course Management (Academic Planning)
          </h2>
          <h4 className="gloock-regular text-start fw-bold mb-4">
            1. Course Management
          </h4>
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-12">
              <p className="unbounded">
                <b>+</b> Add Theory (Regular) Subject/ Course
              </p>
              <p className="unbounded">
                <b>+</b> Add Theory (Elective) Subject/ Course
              </p>
              <p className="unbounded">
                <b>+</b> Assign Faculty to Practical (Regular/ Elective)
                Subject/Course
              </p>
              <p className="unbounded">
                <b>+</b> Add Students to Theory Elective Course/ Subject
              </p>
              <p className="unbounded">
                <b>+</b> Remove Theory Subject/ Course from Group/Semester
              </p>
              <p className="unbounded">
                <b>+</b> Add Students to Elective Practical Course/ Subject
                Batch
              </p>
              <p className="unbounded">
                <b>+</b> Add / Remove Experiential Learning Tag to Theory
                (Regular /Elective ) Course / Subject
              </p>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12">
              <p className="unbounded">
                <b>+</b> Add Practical Subject/ Course
              </p>
              <p className="unbounded">
                <b>+</b> Assign Faculty to Theory (Regular/ Elective ) Subject/
                Course
              </p>
              <p className="unbounded">
                <b>+</b> Add Students to Theory Elective Course / Subject
              </p>
              <p className="unbounded">
                <b>+</b> View Students of Theory Elective Course/ Subject
              </p>
              <p className="unbounded">
                <b>+</b> Add Batch for Elective Practical Course / Subject
              </p>
              <p className="unbounded">
                <b>+</b> Get Subjects / Courses from Previous Academic Year
              </p>
              <p className="unbounded">
                <b>+</b> Add / Remove Experiential Learning Tag to Practical
                (Regular /Elective ) Course / Subject
              </p>
            </div>
            <div className="row mt-4">
              <div className="col-lg-6 col-md-6 col-sm-12">
                <h4 className="gloock-regular text-start fw-bold mb-4">
                  2. Reports
                </h4>
                <p className="unbounded">
                  <b>+</b> Report
                </p>
                <p className="unbounded">
                  <b>+</b> Average Percentage of Courses that include
                  Experiential
                </p>
                <p className="unbounded">
                  <b>+</b> Learning through Project work / Field work /
                  Internship Report
                </p>
                <p className="unbounded">
                  <b>+</b> Percentage of Programmes in which Choice Based Credit
                </p>
                <p className="unbounded">
                  <b>+</b> System(CBCS) / Elective Course System Implemented
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* 4th Section - Course Management (Academic Planning) Ends*/}

        {/* 5th Section - Syllabus Management (Academic Planning) |Submodule And Its Features */}
        <div className="row mb-4">
          <div className="col-lg-6 col-md-6 col-sm-12">
            <img
              className="img-fluid h-100"
              src={student_relationship}
              alt=""
            />
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 text-start ps-4">
            <h2 className="gloock-regular">
              Syllabus Management (Academic Planning) |Submodule And Its
              Features
            </h2>
            <p className="unbounded">
              <b>+</b> Add Topic
            </p>
            <p className="unbounded">
              <b>+</b> Import Syllabus
            </p>
            <p className="unbounded">
              <b>+</b> Assign Instructor to topic
            </p>
            <p className="unbounded">
              <b>+</b> Syllabus Sorting & Subtopic Addition
            </p>
            <p className="unbounded">
              <b>+</b> View Course Outcome & Learning Outcome
            </p>
          </div>
        </div>
        {/* 5th Section - Syllabus Management (Academic Planning) |Submodule And Its Features */}
      </div>
    </>
  );
}

export default CampusAutomation;
