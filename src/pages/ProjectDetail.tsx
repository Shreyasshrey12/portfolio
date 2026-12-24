import { useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { PageTransition } from '../components/PageTransition'
import { ProjectDetails } from '../components/ProjectDetails'
import { NotFound } from './NotFound'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)

  useDocumentTitle(
    project ? `${project.title} | Shreyas D R` : 'Project Not Found | Shreyas D R',
    project ? project.description : 'Requested project could not be found.'
  )

  if (!project) {
    return <NotFound />
  }

  return (
    <PageTransition>
      <ProjectDetails project={project} />
    </PageTransition>
  )
}
