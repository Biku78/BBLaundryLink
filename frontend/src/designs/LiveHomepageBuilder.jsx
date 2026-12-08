import { useGetHomepageQuery, useGetPartnersQuery, usePublishHomepageMutation } from "../services/api";
import { DEFAULT_DESIGN } from "../data/pageDesign";
import { BuilderPanel } from "./AdminBuilder";

// The editor is mounted only after the server version has been loaded. The
// version prevents an old draft silently overwriting another admin's work.
export default function LiveHomepageBuilder({ db, notify }) {
  const { data, isLoading, isError, refetch } = useGetHomepageQuery();
  const { data: partners = [] } = useGetPartnersQuery();
  const [publish, { isLoading: isPublishing }] = usePublishHomepageMutation();
  if (isLoading) return <p>Loading the published home page…</p>;
  if (isError || !data) return <div role="alert">Unable to load the home page. <button onClick={refetch}>Retry</button></div>;
  return <BuilderPanel db={{ ...db, design: data.design }} notify={notify} partners={partners}
    onPublish={(design) => publish({ design, version: data.version }).unwrap()}
    onReset={() => structuredClone(DEFAULT_DESIGN)} isPublishing={isPublishing} />;
}
