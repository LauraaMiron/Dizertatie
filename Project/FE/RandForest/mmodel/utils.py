import numpy as np


#Gini impurity measures how “mixed” the labels are in a node
def gini(y):
    counts = np.bincount(y) #diff types
    probs = counts / len(y) #probs
    return 1.0 - np.sum(probs ** 2) #gini fromula

def best_split(X, y, feature_idx):
    #X: feature matrix (n_samples, n_features)
    #y: labels
    #feature_idx: which feature to test

    values = np.unique(X[:, feature_idx]) #every unique feature value as a threshold
    best_gini = 1
    best_threshold = None

    for val in values:
        left = y[X[:, feature_idx] <= val]
        right = y[X[:, feature_idx] > val]

        if len(left) == 0 or len(right) == 0:
            continue
        #weighted impurity of this split
        g = (len(left)/len(y)) * gini(left) + \
            (len(right)/len(y)) * gini(right)

        if g < best_gini:
            best_gini = g
            best_threshold = val

    return best_gini, best_threshold
