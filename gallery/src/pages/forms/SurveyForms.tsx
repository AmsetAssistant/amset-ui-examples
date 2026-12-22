import { Card, Grid, GridItem, NpsSurvey, Questionnaire, useNotifications, type Answers, type NpsSurveyProps } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { NPS_QUESTIONS, SURVEY_QUESTIONS } from '../../data/forms'
import { SubmittedResult } from './SubmittedResult'

type NpsAnswer = Parameters<NonNullable<NpsSurveyProps['onSubmit']>>[0]

/** The two surveys we send customers: a short profile and the quarterly NPS. */
export function SurveyForms(): ReactNode {
  const notifications = useNotifications()
  const [answers, setAnswers] = useState<Answers | null>(null)
  const [score, setScore] = useState<number | null>(null)
  const [comment, setComment] = useState('')
  const [nps, setNps] = useState<NpsAnswer | null>(null)
  const sendProfile = (sent: Answers): void => {
    setAnswers(sent)
    notifications.show({ title: 'Thanks for your answers', tone: 'success' })
  }
  return (
    <Grid fixed columns={12} gap="lg" align="start">
      <GridItem span={{ base: 12, xl: 6 }}>
        <Card title="Customer profile" subtitle="Three questions after sign-up">
          <Questionnaire label="Customer profile" questions={SURVEY_QUESTIONS} submitLabel="Send answers" onSubmit={sendProfile} />
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, xl: 6 }}>
        <Card title="Quarterly NPS" subtitle="Sent to every active account">
          <NpsSurvey
            question="How likely are you to recommend Northwind to a colleague?"
            lowEnd="Not likely"
            highEnd="Very likely"
            value={score}
            onChange={setScore}
            comment={comment}
            onComment={setComment}
            questions={NPS_QUESTIONS}
            onSubmit={setNps}
            submitted={nps !== null}
            thanks="Thank you! Your feedback goes straight to the product team."
          />
        </Card>
      </GridItem>
      <GridItem span={{ base: 12, xl: 6 }}>
        <SubmittedResult title="Profile answers" value={answers} />
      </GridItem>
      <GridItem span={{ base: 12, xl: 6 }}>
        <SubmittedResult title="NPS answer" value={nps} />
      </GridItem>
    </Grid>
  )
}
