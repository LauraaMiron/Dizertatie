import { View, Text, StyleSheet, ScrollView } from "react-native";
import GeneGame from "./geneCard";
export default function VariantPathogenicityScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* HERO */}
      <View style={styles.hero}>
        <Text style={styles.title}>Understanding Genetic Risk</Text>
        <Text style={styles.subtitle}>
          How small DNA changes can impact your health
        </Text>
      </View>

      {/* INTRO */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>What is a genetic variant?</Text>
        <Text style={styles.text}>
          Every person has millions of small differences in their DNA. These are
          called genetic variants. Most are harmless, but some can change how
          proteins function and may lead to disease.
        </Text>

        <Text style={styles.text}>
          In fact, a typical human genome contains tens of thousands of variants,
          but only a very small fraction are clinically important.
        </Text>
      </View>

      {/* CLASSIFICATION */}
      <View style={styles.cardAlt}>
        <Text style={styles.sectionTitle}>How variants are classified</Text>

        <Text style={styles.bullet}>• Pathogenic → causes disease</Text>
        <Text style={styles.bullet}>• Likely pathogenic → probably harmful</Text>
        <Text style={styles.bullet}>• Uncertain (VUS) → unknown effect</Text>
        <Text style={styles.bullet}>• Likely benign → probably harmless</Text>
        <Text style={styles.bullet}>• Benign → no health impact</Text>

        <Text style={styles.text}>
          Many variants fall into the “uncertain” category, which is one of the
          biggest challenges in modern medicine.
        </Text>
      </View>

      {/* GENE SECTION */}
      <View style={styles.crazyCard}>
        <Text style={styles.sectionTitleWhite}>Important Disease-Related Genes</Text>

        <Text style={styles.textWhite}>
          Some genes are more sensitive to mutations than others. Changes in
          these genes are more likely to cause disease.
        </Text>

        <Text style={styles.gene}>BRCA1 / BRCA2</Text>
        <Text style={styles.textWhite}>
          These genes are involved in DNA repair. Pathogenic variants are strongly
          linked to breast and ovarian cancer risk.
        </Text>

        <Text style={styles.gene}>TP53</Text>
        <Text style={styles.textWhite}>
          Known as the “guardian of the genome”, this gene controls cell growth.
          Mutations can lead to multiple cancers.
        </Text>

        <Text style={styles.gene}>CFTR</Text>
        <Text style={styles.textWhite}>
          Variants in this gene cause cystic fibrosis, affecting lungs and digestion.
        </Text>

        <Text style={styles.gene}>SCN1A</Text>
        <Text style={styles.textWhite}>
          Associated with epilepsy disorders, especially Dravet syndrome.
        </Text>

        <Text style={styles.gene}>FBN1</Text>
        <Text style={styles.textWhite}>
          Linked to Marfan syndrome, affecting connective tissue and heart.
        </Text>
      </View>

      {/* HOW DAMAGE HAPPENS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>How can a variant cause disease?</Text>

        <Text style={styles.text}>
          Variants can affect proteins in several ways:
        </Text>

        <Text style={styles.bullet}>
          • Changing an amino acid (missense variant)
        </Text>
        <Text style={styles.bullet}>
          • Disrupting protein structure
        </Text>
        <Text style={styles.bullet}>
          • Affecting how proteins interact
        </Text>
        <Text style={styles.bullet}>
          • Blocking important biological pathways
        </Text>

        <Text style={styles.text}>
          Even a single amino acid change can sometimes have major effects.
        </Text>
      </View>

      {/* RESEARCH INSIGHTS */}
      <View style={styles.cardAlt}>
        <Text style={styles.sectionTitle}>What research shows</Text>

        <Text style={styles.text}>
          Modern studies analyze over 100,000 genetic variants using databases
          like gnomAD and ClinVar :contentReference[oaicite:1].
        </Text>

        <Text style={styles.bullet}>
          • gnomAD → contains mostly benign variants from healthy populations
        </Text>
        <Text style={styles.bullet}>
          • ClinVar → contains clinically reported disease variants
        </Text>

        <Text style={styles.text}>
          Research shows that:
        </Text>

        <Text style={styles.bullet}>
          • Gene identity alone explains a large part of disease risk
        </Text>
        <Text style={styles.bullet}>
          • Variant-specific details add additional precision
        </Text>
        <Text style={styles.bullet}>
          • Many AI models can be biased if not carefully tested
        </Text>
      </View>

      {/* POPULATION INFO */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Why frequency matters</Text>

        <Text style={styles.text}>
          Variants that are common in the population are usually harmless.
        </Text>

        <Text style={styles.text}>
          Rare variants are more likely to be harmful because natural selection
          removes dangerous mutations over time.
        </Text>
      </View>

      {/* FINAL WARNING */}
      <View style={styles.warningCard}>
        <Text style={styles.warningTitle}>Important Medical Note</Text>
        <Text style={styles.warningText}>
          Genetic predictions are not a diagnosis. They are tools that help
          doctors understand risk, but decisions must always be made together
          with medical professionals.
        </Text>
      </View>
{/* DEEP DIVE SECTION */}
<View style={styles.deepSection}>
  <Text style={styles.deepTitle}>
    A Deeper Look into Variant Pathogenicity
  </Text>

  <Text style={styles.deepText}>
    Understanding whether a genetic variant is harmful is one of the most
    important challenges in modern medicine. Every individual carries
    thousands of genetic differences, yet only a very small number have a
    direct impact on health.
  </Text>

  <Text style={styles.deepText}>
    Variants that occur within protein-coding regions are especially
    important because they can directly alter how proteins function.
    Proteins are responsible for nearly all processes in the human body,
    from metabolism to cell communication.
  </Text>

  <Text style={styles.deepText}>
    One of the most common types of variants is the missense variant,
    where a single change in DNA leads to a different amino acid in the
    protein. While some of these changes are harmless, others can
    destabilize the protein structure or interfere with its function.
  </Text>

  <Text style={styles.deepText}>
    The impact of a variant depends on multiple factors. First, the gene
    itself plays a crucial role. Some genes are highly sensitive to
    mutations, meaning even small changes can lead to disease.
  </Text>

  <Text style={styles.deepText}>
    Second, the exact location of the variant within the protein matters.
    Variants occurring in critical regions, such as active sites or
    binding interfaces, are more likely to disrupt function.
  </Text>

  <Text style={styles.deepText}>
    Another important factor is how common the variant is in the general
    population. Variants that are frequently observed are usually
    considered benign, as harmful mutations are typically removed through
    natural selection over time.
  </Text>

  <Text style={styles.deepText}>
    Modern research combines large-scale datasets such as population
    databases and clinical variant repositories to better understand
    these patterns. These datasets contain hundreds of thousands of
    variants and provide valuable insight into how genetic variation is
    distributed across different genes.
  </Text>

  <Text style={styles.deepText}>
    However, interpreting these data is not straightforward. Many machine
    learning models can achieve high accuracy but may rely on hidden
    biases, such as learning gene-specific patterns rather than true
    biological effects.
  </Text>

  <Text style={styles.deepText}>
    This is why modern approaches aim to separate gene-level information
    from variant-level effects. By doing so, researchers can better
    understand whether a prediction is driven by the gene itself or by the
    specific mutation.
  </Text>

  <Text style={styles.deepText}>
    Despite advances in computational methods, many variants remain
    classified as “uncertain significance.” This reflects the complexity
    of human biology and the limitations of current knowledge.
  </Text>

  <Text style={styles.deepText}>
    Ultimately, variant pathogenicity prediction is not about providing
    definitive answers, but about guiding further investigation. These
    predictions help prioritize which variants should be studied more
    closely in clinical or laboratory settings.
  </Text>

  <Text style={styles.deepText}>
    As genomic technologies continue to evolve, the integration of data,
    biology, and computation will play an increasingly important role in
    personalized medicine and disease prevention.
  </Text>
</View>
 <GeneGame />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5efe6",
    padding: 20,
  },
gene: {
  fontSize: 14,
  fontWeight: "700",
  color: "white",
  backgroundColor: "#b91c1c",
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 20,
  alignSelf: "flex-start",
  marginTop: 15,
},
deepSection: {
  marginTop: 30,
  marginBottom: 50,
  padding: 25,
  borderRadius: 30,

  backgroundColor: "#7f1d1d", // 🔥 dark elegant

  shadowColor: "#000",
  shadowOpacity: 0.25,
  shadowRadius: 20,
  elevation: 10,
},

deepTitle: {
  fontSize: 24,
  fontWeight: "800",
  color: "#fde68a",
  marginBottom: 20,
},

deepText: {
  fontSize: 15,
  color: "#fff",
  lineHeight: 24,
  marginBottom: 12,
},
  hero: {
    marginBottom: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#7f1d1d",
  },

  subtitle: {
    fontSize: 16,
    color: "#a16207",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#fff3e0",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  cardAlt: {
    backgroundColor: "#fde68a",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  crazyCard: {
    backgroundColor: "#7f1d1d",
    padding: 25,
    borderRadius: 25,
    marginBottom: 20,
  },

  warningCard: {
    backgroundColor: "#fee2e2",
    padding: 20,
    borderRadius: 20,
    marginBottom: 40,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#7f1d1d",
    marginBottom: 10,
  },

  sectionTitleWhite: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
    marginBottom: 10,
  },

  text: {
    fontSize: 15,
    color: "#7f1d1d",
    lineHeight: 22,
  },

  textWhite: {
    fontSize: 15,
    color: "#fff",
    lineHeight: 22,
  },

  bullet: {
    color: "#7f1d1d",
    marginTop: 5,
  },

  bulletWhite: {
    color: "#fff",
    marginTop: 5,
  },

  bold: {
    fontWeight: "700",
  },

  warningTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#b91c1c",
    marginBottom: 10,
  },

  warningText: {
    color: "#7f1d1d",
  },
});