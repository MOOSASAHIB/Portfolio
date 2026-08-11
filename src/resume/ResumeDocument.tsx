import React from "react";
import { Document, Page, StyleSheet, Text, View, Link, Image } from "@react-pdf/renderer";
import { profile } from "../data/profile";
import fs from "node:fs";
import path from "node:path";

let hasPhoto = false;
try {
  hasPhoto = fs.existsSync(path.join(process.cwd(), "public", "profile.jpg"));
} catch (e) {
  // safe fallback
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#FFFFFF",
    fontFamily: "Helvetica",
    fontSize: 8,
    lineHeight: 1.25,
    color: "#2D3748",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderBottomWidth: 1.5,
    borderBottomColor: "#E2E8F0",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 24,
    paddingRight: 24,
  },
  photo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
  initialsContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#1A365D",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
  initials: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: "#1E293B",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  subtitle: {
    fontSize: 9.5,
    fontFamily: "Helvetica",
    color: "#64748B",
    marginTop: 2,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  mainBody: {
    flexDirection: "row",
    flex: 1,
  },
  leftColumn: {
    width: "35%",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 24,
    paddingRight: 14,
  },
  rightColumn: {
    width: "65%",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 14,
    paddingRight: 24,
    borderLeftWidth: 1.5,
    borderLeftColor: "#E2E8F0",
  },
  sectionTitle: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: "#1E293B",
    textTransform: "uppercase",
    letterSpacing: 1,
    borderBottomWidth: 1.5,
    borderBottomColor: "#E2E8F0",
    paddingBottom: 3,
    marginBottom: 6,
    marginTop: 10,
  },
  sectionTitleFirst: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: "#1E293B",
    textTransform: "uppercase",
    letterSpacing: 1,
    borderBottomWidth: 1.5,
    borderBottomColor: "#E2E8F0",
    paddingBottom: 3,
    marginBottom: 6,
    marginTop: 0,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  contactIcon: {
    width: 10,
    marginRight: 6,
    fontSize: 8.5,
    color: "#4A5568",
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
  },
  contactText: {
    fontSize: 8,
    color: "#4A5568",
    flex: 1,
  },
  contactLink: {
    color: "#2B6CB0",
    textDecoration: "none",
  },
  bulletList: {
    marginTop: 2,
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: 2.5,
    alignItems: "flex-start",
  },
  bulletSign: {
    width: 8,
    fontSize: 8,
    color: "#2B6CB0",
    fontFamily: "Helvetica-Bold",
  },
  bulletText: {
    flex: 1,
    fontSize: 8,
    color: "#4A5568",
  },
  educationTitle: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: "#2D3748",
  },
  educationSchool: {
    fontSize: 8,
    color: "#4A5568",
    marginTop: 1,
  },
  educationYear: {
    fontSize: 8,
    color: "#718096",
    fontStyle: "italic",
    marginTop: 1,
  },
  profileText: {
    fontSize: 8,
    color: "#4A5568",
    textAlign: "justify",
    lineHeight: 1.3,
  },
  experienceItem: {
    marginBottom: 8,
  },
  experienceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  experienceRole: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: "#2D3748",
    textTransform: "uppercase",
  },
  experienceCompany: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#2B6CB0",
    marginTop: 1,
  },
  experienceDate: {
    fontSize: 8,
    color: "#718096",
    fontFamily: "Helvetica-Oblique",
  },
  projectItem: {
    marginBottom: 6,
  },
  projectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  projectTitle: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: "#2D3748",
  },
  projectLinks: {
    fontSize: 7.5,
    color: "#2B6CB0",
  },
  projectDesc: {
    fontSize: 8,
    color: "#4A5568",
    marginTop: 1,
    textAlign: "justify",
  },
  projectTech: {
    fontSize: 7.5,
    color: "#718096",
    fontStyle: "italic",
    marginTop: 1,
  },
});

export function ResumeDocument() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header Block */}
        <View style={styles.headerContainer}>
          {hasPhoto ? (
            <Image style={styles.photo} src="public/profile.jpg" />
          ) : (
            <View style={styles.initialsContainer}>
              <Text style={styles.initials}>MP</Text>
            </View>
          )}
          <View style={styles.headerText}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.subtitle}>Web Development</Text>
          </View>
        </View>

        {/* Main Body */}
        <View style={styles.mainBody}>
          {/* Left Column */}
          <View style={styles.leftColumn}>
            {/* Contact */}
            <Text style={styles.sectionTitleFirst}>Contact</Text>
            
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>P</Text>
              <Text style={styles.contactText}>+91 94892 23377</Text>
            </View>
            
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>E</Text>
              <Text style={styles.contactText}>
                <Link style={styles.contactLink} src={`mailto:${profile.email}`}>
                  {profile.email}
                </Link>
              </Text>
            </View>
            
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>L</Text>
              <Text style={styles.contactText}>{profile.location}</Text>
            </View>

            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>G</Text>
              <Text style={styles.contactText}>
                <Link style={styles.contactLink} src={profile.links.github}>
                  github.com/MOOSASAHIB
                </Link>
              </Text>
            </View>

            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>I</Text>
              <Text style={styles.contactText}>
                <Link style={styles.contactLink} src={profile.links.linkedin}>
                  linkedin.com/in/moosa-sahib
                </Link>
              </Text>
            </View>

            {/* Skills */}
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.bulletList}>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Web Design</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Responsive Layouts</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Front End Coding</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>React & Next.js</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Backend Integration</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Problem-Solving</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Security Audit Basics</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Linux & CLI</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Team Collaboration</Text>
              </View>
            </View>

            {/* Education */}
            <Text style={styles.sectionTitle}>Education</Text>
            <View style={{ marginBottom: 4 }}>
              <Text style={styles.educationTitle}>B.E. in AI and ML</Text>
              <Text style={styles.educationSchool}>Noorul Islam Centre for Higher Education</Text>
              <Text style={styles.educationYear}>2024 – Present (Ongoing)</Text>
            </View>

            {/* Language */}
            <Text style={styles.sectionTitle}>Language</Text>
            <View style={styles.bulletList}>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>English (Professional)</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bulletSign}>•</Text>
                <Text style={styles.bulletText}>Tamil (Native)</Text>
              </View>
            </View>
          </View>

          {/* Right Column */}
          <View style={styles.rightColumn}>
            {/* Profile */}
            <Text style={styles.sectionTitleFirst}>Profile</Text>
            <Text style={styles.profileText}>{profile.summary}</Text>

            {/* Experience */}
            <Text style={styles.sectionTitle}>Experience</Text>
            
            <View style={styles.experienceItem}>
              <View style={styles.experienceHeader}>
                <Text style={styles.experienceRole}>Cyber Security Intern</Text>
                <Text style={styles.experienceDate}>June 2026 – July 2026</Text>
              </View>
              <Text style={styles.experienceCompany}>CodeAlpha</Text>
              <View style={styles.bulletList}>
                <View style={styles.bulletItem}>
                  <Text style={styles.bulletSign}>•</Text>
                  <Text style={styles.bulletText}>Conducted vulnerability assessments and sandbox scans on 5+ targets using Nmap and Wireshark.</Text>
                </View>
                <View style={styles.bulletItem}>
                  <Text style={styles.bulletSign}>•</Text>
                  <Text style={styles.bulletText}>Authored 4 security logs outlining fixes, improving simulated integrity by 30%.</Text>
                </View>
              </View>
            </View>

            <View style={styles.experienceItem}>
              <View style={styles.experienceHeader}>
                <Text style={styles.experienceRole}>Junior Web Developer</Text>
                <Text style={styles.experienceDate}>2024 – Present</Text>
              </View>
              <Text style={styles.experienceCompany}>Personal & Academic Projects</Text>
              <View style={styles.bulletList}>
                <View style={styles.bulletItem}>
                  <Text style={styles.bulletSign}>•</Text>
                  <Text style={styles.bulletText}>Engineered 3 responsive React web apps utilizing REST APIs, lowering load times by 15%.</Text>
                </View>
                <View style={styles.bulletItem}>
                  <Text style={styles.bulletSign}>•</Text>
                  <Text style={styles.bulletText}>Developed modular layouts, reducing codebase redundancy by 25% through reusable elements.</Text>
                </View>
              </View>
            </View>

            {/* Projects */}
            <Text style={styles.sectionTitle}>Projects</Text>

            <View style={styles.projectItem}>
              <View style={styles.projectHeader}>
                <Text style={styles.projectTitle}>QuickCart</Text>
                <Text style={styles.projectLinks}>
                  <Link style={styles.contactLink} src="https://github.com/MOOSASAHIB/quickcart">Demo</Link> |{" "}
                  <Link style={styles.contactLink} src="https://github.com/MOOSASAHIB/quickcart">GitHub</Link>
                </Text>
              </View>
              <Text style={styles.projectDesc}>Lightweight React shopping cart optimized for low-latency state changes, reducing re-renders by 40%.</Text>
              <Text style={styles.projectTech}>Tech: React, JavaScript, CSS</Text>
            </View>

            <View style={styles.projectItem}>
              <View style={styles.projectHeader}>
                <Text style={styles.projectTitle}>FoodFacts App</Text>
                <Text style={styles.projectLinks}>
                  <Link style={styles.contactLink} src="https://github.com/MOOSASAHIB/foodfacts-app">Demo</Link> |{" "}
                  <Link style={styles.contactLink} src="https://github.com/MOOSASAHIB/foodfacts-app">GitHub</Link>
                </Text>
              </View>
              <Text style={styles.projectDesc}>Nutritional catalog application, lowering network payload sizes by 25% through optimized JSON filters.</Text>
              <Text style={styles.projectTech}>Tech: JavaScript, HTML, CSS</Text>
            </View>

            <View style={styles.projectItem}>
              <View style={styles.projectHeader}>
                <Text style={styles.projectTitle}>Country Peek</Text>
                <Text style={styles.projectLinks}>
                  <Link style={styles.contactLink} src="https://github.com/MOOSASAHIB/country-peek">Demo</Link> |{" "}
                  <Link style={styles.contactLink} src="https://github.com/MOOSASAHIB/country-peek">GitHub</Link>
                </Text>
              </View>
              <Text style={styles.projectDesc}>Geographical analyzer compiling global metrics, utilizing local storage mechanics to cache queries.</Text>
              <Text style={styles.projectTech}>Tech: JavaScript, HTML, CSS</Text>
            </View>

            {/* Certifications */}
            <Text style={styles.sectionTitle}>Certifications</Text>
            <View style={styles.bulletList}>
              {profile.certifications
                .filter((cert) => cert.showOnResume !== false)
                .map((cert) => (
                  <View style={styles.bulletItem} key={cert.title}>
                    <Text style={styles.bulletSign}>•</Text>
                    <Text style={styles.bulletText}>
                      {cert.title.toLowerCase().includes(cert.issuer.toLowerCase().split(" ")[0])
                        ? cert.title
                        : `${cert.issuer} ${cert.title}`}
                      {cert.status === "in-progress" ? " (In Progress)" : ""}
                    </Text>
                  </View>
                ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
