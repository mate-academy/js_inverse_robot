'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};
  const keys = Object.keys(robot);
  const values = Object.values(robot);
  const valuesSet = new Set(values);

  if (values.length !== valuesSet.size) {
    return null;
  } else {
    for (let i = 0; i < keys.length; i++) {
      inversedRobot[values[i]] = keys[i];
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
