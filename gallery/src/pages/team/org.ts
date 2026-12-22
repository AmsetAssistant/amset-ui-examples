import type { OrgNode } from '@amset-ui/react'

import type { Member } from '../../data/team'

function nodeOf(member: Member, members: readonly Member[]): OrgNode {
  const reports = members.filter((candidate) => candidate.managerId === member.id)
  return {
    id: member.id,
    name: member.name,
    title: member.title,
    ...(reports.length > 0 ? { children: reports.map((report) => nodeOf(report, members)) } : {}),
  }
}

/** The org chart: everybody hangs from their manager. */
export function orgChart(members: readonly Member[]): readonly OrgNode[] {
  return members.filter((member) => member.managerId === null).map((root) => nodeOf(root, members))
}
