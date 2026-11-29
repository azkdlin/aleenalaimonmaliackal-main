import { describe, expect, it } from "vitest";
import { CERTIFICATIONS, EDUCATION, HIGHLIGHTS, INTERNSHIPS, PROJECTS, REFLECTIONS } from "@/lib/content";
import ethicalHackingCertificate from "@/assets/ethical-hacking-certificate.png";
import projectManagerCertificate from "@/assets/project-manager-certificate.png";
import dbmsCertificate from "@/assets/dbms-certificate.png";
import udemyCertificate from "@/assets/udemy-ai-certificate.png";
import kshitikshaLogo from "@/assets/kshitiksha-foundation-logo.jpg";
import muthootGroupLogo from "@/assets/muthoot-group-logo.jpg";

describe("Academic details", () => {
  it("does not attach a report link to Setu", () => {
    const setu = PROJECTS.find((item) => item.title === "Setu");
    expect(setu).toBeDefined();
    expect(setu?.report).toBeUndefined();
  });
  it("uses BCA GPA 8.05 in overview and education", () => {
    expect(HIGHLIGHTS.find((item) => item.label === "BCA GPA")?.value).toBe("8.05");
    expect(EDUCATION.find((item) => item.degree === "Bachelor of Computer Applications")?.note).toBe("GPA 8.05");
  });

  it.each([
    ["Ethical Hacking Internship — CoHort 10", ethicalHackingCertificate],
    ["Project Manager Job Simulation", projectManagerCertificate],
    ["DBMS Course", dbmsCertificate],
    ["Artificial Intelligence Principles and Practices — Part 1", udemyCertificate],
  ])("attaches the supplied certificate picture for %s", (title, image) => {
    expect(CERTIFICATIONS.find((item) => item.title === title)?.image).toBe(image);
  });

  it("removes all external credential links", () => {
    expect(CERTIFICATIONS.filter((item) => item.credential)).toEqual([]);
  });

  it("marks each professional experience entry with its organisation logo", () => {
    expect(INTERNSHIPS.find((item) => item.org === "Muthoot Management Academy")?.logo).toBe(muthootGroupLogo);
    expect(INTERNSHIPS.find((item) => item.org === "The Muthoot Group")?.logo).toBe(muthootGroupLogo);
    expect(INTERNSHIPS.find((item) => item.org === "Kshithiksha Foundation (NGO)")?.logo).toBe(kshitikshaLogo);
  });

  it("uses the three reflection titles from the supplied PDF", () => {
    expect(REFLECTIONS.map((item) => item.title)).toEqual([
      "Reflection 1: My Internship at The Muthoot Group",
      "Reflection 2: Connecting Practice and Theory",
      "Reflection 3: Caligo Management Fest at Marian Institute of Management",
    ]);
  });
});