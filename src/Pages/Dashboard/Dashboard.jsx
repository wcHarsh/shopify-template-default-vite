import { Layout, Page } from "@shopify/polaris";
import { Fragment } from "react";

export default function Dashboard() {

  return (
    <Fragment>
      <Page title="Dashboard">
        <Layout>
          <Layout.Section>
            <Text>Dashboard</Text>
          </Layout.Section>
        </Layout>
      </Page>
    </Fragment>
  );
}
