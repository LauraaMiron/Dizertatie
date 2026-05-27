import numpy as np
from mmodel.utils import best_split
from mmodel.Node import Node

class DecisionTree:
    def __init__(self, max_depth=10, min_samples_leaf=5, n_features=None, class_weights=None):
        self.max_depth = max_depth
        self.min_samples_leaf = min_samples_leaf
        self.n_features = n_features
        self.root = None
        self.class_weights = class_weights
        self.feature_importances_ = None  # adăugăm atributul

    def fit(self, X, y):
        self.n_classes = len(set(y))
        self.n_total_features = X.shape[1]
        if self.n_features is None:
            self.n_features = int(np.sqrt(self.n_total_features))
        self.feature_importances_ = np.zeros(self.n_total_features)  # initializează
        self.root = self._grow(X, y, depth=0)

        # normalizăm importanțele astfel încât suma să fie 1
        total = self.feature_importances_.sum()
        if total > 0:
            self.feature_importances_ /= total

    def _grow(self, X, y, depth):
        # Frunză dacă e prea mic, adâncime maximă sau doar o clasă
        if len(y) < self.min_samples_leaf or depth >= self.max_depth or len(set(y)) == 1:
            value = self._weighted_mean(y)
            return Node(value=value)

        # Alege subset random de features
        feat_idxs = np.random.choice(self.n_total_features, self.n_features, replace=False)
        best_feat, best_thresh, best_gini, best_gain = None, None, 1, 0

        parent_gini = self._gini(y)

        for f in feat_idxs:
            g, t = best_split(X, y, f)
            if t is not None:
                gain = parent_gini - g
                if g < best_gini:
                    best_feat, best_thresh, best_gini, best_gain = f, t, g, gain

        if best_feat is None:
            return Node(value=self._weighted_mean(y))

        # Adăugăm contribuția la importanța feature-ului
        self.feature_importances_[best_feat] += best_gain

        left_idx = X[:, best_feat] <= best_thresh
        right_idx = X[:, best_feat] > best_thresh

        left = self._grow(X[left_idx], y[left_idx], depth + 1)
        right = self._grow(X[right_idx], y[right_idx], depth + 1)

        return Node(best_feat, best_thresh, left, right)

    def _weighted_mean(self, y):
        if self.class_weights is not None:
            weights = np.array([self.class_weights[int(label)] for label in y])
            return np.average(y, weights=weights)
        return np.mean(y)

    def _gini(self, y):
        if len(y) == 0:
            return 0
        p = np.bincount(y, minlength=self.n_classes) / len(y)
        return 1 - np.sum(p**2)

    def predict_one(self, x, node):
        if node.value is not None:
            return node.value
        if x[node.feature] <= node.threshold:
            return self.predict_one(x, node.left)
        else:
            return self.predict_one(x, node.right)

    def predict(self, X):
        return np.array([self.predict_one(x, self.root) for x in X])