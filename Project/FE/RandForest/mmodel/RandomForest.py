import numpy as np
from .DecisionTree import DecisionTree

class RandomForest:
    def __init__(self, n_trees=50, max_depth=10, min_samples_leaf=5, class_weights=None):
        self.n_trees = n_trees
        self.max_depth = max_depth
        self.min_samples_leaf = min_samples_leaf
        self.class_weights = class_weights
        self.trees = []
        self.feature_importances_ = None  # initializează atributul

    def fit(self, X, y):
        self.trees = []
        n_samples = X.shape[0]

        for _ in range(self.n_trees):
            idxs = np.random.choice(n_samples, n_samples, replace=True)
            X_sample = X[idxs]
            y_sample = y[idxs]

            tree = DecisionTree(
                max_depth=self.max_depth,
                min_samples_leaf=self.min_samples_leaf,
                class_weights=self.class_weights
            )
            tree.fit(X_sample, y_sample)
            self.trees.append(tree)

        # Calculăm feature importances după antrenarea tuturor arborilor
        # presupunem că fiecare tree are .feature_importances_
        self.feature_importances_ = np.mean(
            [tree.feature_importances_ for tree in self.trees], axis=0
        )

    def predict_proba(self, X):
        tree_preds = np.array([tree.predict(X) for tree in self.trees])
        return np.mean(tree_preds, axis=0)

    def predict(self, X, threshold=0.5):
        probs = self.predict_proba(X)
        return (probs >= threshold).astype(int)