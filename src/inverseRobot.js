'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const key = Object.values(robot);
  const val = Object.keys(robot);
  const rez = {};

  for (let i = 0; i < key.length; i++) {
    if (rez.hasOwnProperty(key[i])) {
      return null;
    }

    rez[key[i]] = val[i];
  }

  return rez;
}

module.exports = inverseRobot;
