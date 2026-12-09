import { jsPDF } from "jspdf"

function teamMembers(team) {
  const members = [
    {
      role: "Team Leader",
      name: team.teamLeaderName,
      email: team.teamLeaderEmail,
    },
    {
      role: "Team Member 1",
      name: team.teamMember1Name,
      email: team.teamMember1Email,
    },
  ]

  if (team.teamMember2Name?.trim()) {
    members.push({
      role: "Team Member 2",
      name: team.teamMember2Name,
      email: "",
    })
  }

  return members
}

function wrapText(doc, text, x, y, maxWidth, lineHeight) {
  const lines = doc.splitTextToSize(text, maxWidth)
  doc.text(lines, x, y)
  return y + lines.length * lineHeight
}

export function downloadEventParticipationPdf(event) {
  const teams = event.registrations || []
  const totalTeams = teams.length
  const totalMembers = teams.reduce((sum, team) => sum + teamMembers(team).length, 0)

  const doc = new jsPDF({ unit: "mm", format: "a4" })
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 18
  const maxWidth = pageWidth - margin * 2
  let y = 22

  const ensureSpace = (needed = 16) => {
    if (y + needed > pageHeight - 18) {
      doc.addPage()
      y = 22
    }
  }

  doc.setFont("helvetica", "bold")
  doc.setFontSize(16)
  doc.text("Event Participation Report", margin, y)
  y += 10

  doc.setFontSize(13)
  doc.text(`1. Event name: ${event.title || "Untitled event"}`, margin, y)
  y += 8

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  const meta = [
    event.date && event.time ? `${event.date} · ${event.time}` : event.date,
    event.location,
    event.category,
  ]
    .filter(Boolean)
    .join("  |  ")
  if (meta) {
    y = wrapText(doc, meta, margin, y, maxWidth, 5)
    y += 4
  }

  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.text("2. Participation list (team wise)", margin, y)
  y += 8

  if (totalTeams === 0) {
    doc.setFont("helvetica", "normal")
    doc.setFontSize(11)
    doc.text("No teams have registered for this event yet.", margin, y)
    y += 10
  } else {
    teams.forEach((team, index) => {
      const members = teamMembers(team)
      ensureSpace(18 + members.length * 6)

      doc.setFont("helvetica", "bold")
      doc.setFontSize(11)
      doc.text(`Team ${index + 1}`, margin, y)
      y += 6

      doc.setFont("helvetica", "normal")
      doc.setFontSize(10)
      members.forEach((member) => {
        ensureSpace(8)
        const line = member.email
          ? `${member.role}: ${member.name} (${member.email})`
          : `${member.role}: ${member.name}`
        y = wrapText(doc, line, margin + 4, y, maxWidth - 4, 5)
        y += 2
      })
      y += 4
    })
  }

  ensureSpace(20)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.text(`3. Total members: ${totalMembers}`, margin, y)
  y += 8
  doc.text(`4. Total team: ${totalTeams}`, margin, y)

  const safeName = (event.title || "event").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "_")
  doc.save(`${safeName}_participation.pdf`)
}
