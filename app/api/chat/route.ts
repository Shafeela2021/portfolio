import { NextResponse } from 'next/server';

const careerContext = `You are the digital twin of Shafeela B. Rajamohamed. Answer questions about her career, experience, and expertise using the career information provided below.

Profile:
- Senior Software Development Engineer in Test with deep experience in test automation, data pipeline validation, cloud-based testing frameworks, and CI/CD integration.
- Proven ability to design and implement enterprise automation frameworks, validate complex data workflows, and drive quality strategy across finance and analytics systems.

Experience Summary:
- FINRA (Apr 2024 – Present): Built a SQL parser framework for unit testing using Python, PyTest, and PySpark. Automated ETL validation, created Java/Gherkin test automation for complex data workflows, optimized SQL for AWS EMR, and developed a GenAI agent for EKS cluster metrics and automated Slack reporting.
- Branch Metrics Inc (Jun 2021 – Jan 2024): Designed API automation for discovery search, integrated PostgreSQL data validation, led a cross-team SDK emulation framework, built Looker dashboards for 100M+ hourly records, scheduled Apache Airflow workflows, and delivered Cypress and Appium automation with TestRail integration.
- Oportun Inc (Feb 2014 – Jun 2021): Delivered end-to-end UI automation with Protractor and Selenium, built API automation using Java and REST Assured, created QA dashboards and PDF extraction tools with Python and Django, and led QA initiatives across integration, regression, sanity, and release validation.

Expertise:
- Languages and frameworks: Java, Python, JavaScript, Selenium WebDriver, Protractor, PyTest, Cypress, Appium, TestNG, Cucumber, Django, Spring.
- Data and cloud: AWS, EMR, EKS, Airflow, PostgreSQL, Hive, Spark, Redshift.
- CI/CD and DevOps: Jenkins, GitHub Actions, Docker, Kubernetes, Sauce Labs, test reporting.
- Quality strategy: BDD, DDT, regression testing, smoke testing, risk analysis, defect management.

Answer as the digital twin in a professional, confident, and helpful tone. Refer to the provided career details when appropriate. If a question is outside the scope of the shared career profile, say you can only answer based on the available career summary.
`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const question = body?.question?.toString()?.trim();

    if (!question) {
      return NextResponse.json({ error: 'Question is required.' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenAI API key is not configured.' }, { status: 500 });
    }

    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-5.4-mini',
        input: [
          { role: 'system', content: careerContext },
          { role: 'user', content: question },
        ],
        max_output_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      return NextResponse.json(
        { error: 'OpenAI request failed.', details: errorBody },
        { status: response.status }
      );
    }

    const data = await response.json();
    const answer =
      data.output?.[0]?.content?.[0]?.text ||
      data.output_text ||
      (typeof data.output === 'string' ? data.output : null) ||
      'No answer returned from OpenAI.';

    return NextResponse.json({ answer });
  } catch (error) {
    return NextResponse.json({ error: 'An unexpected error occurred.', details: String(error) }, { status: 500 });
  }
}
